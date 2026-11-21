import { cookies } from "next/headers";

const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
const API_URL = rawApiUrl.replace(/\/+$/, "");

// Helper to get access and refresh tokens individually
async function getAuthTokens(overrideToken?: string) {
  if (typeof window !== "undefined")
    return { accessToken: undefined, refreshToken: undefined };

  const cookieStore = await cookies();
  const accessToken = overrideToken ?? cookieStore.get("access_token")?.value;
  const refreshToken = cookieStore.get("refresh_token")?.value;

  return { accessToken, refreshToken };
}

export async function fetchWithAuth(
  endpoint: string,
  options: RequestInit = {},
  hasRetried = false,
  accessTokenOverride?: string,
): Promise<Response> {
  const { accessToken, refreshToken } =
    await getAuthTokens(accessTokenOverride);

  // Set up request headers using Bearer auth
  const requestHeaders = new Headers(options.headers);
  requestHeaders.set("Content-Type", "application/json");

  if (accessToken) {
    requestHeaders.set("Authorization", `Bearer ${accessToken}`);
  }

  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  const response = await fetch(`${API_URL}${cleanEndpoint}`, {
    ...options,
    headers: requestHeaders,
    credentials: "include",
    signal: options.signal ?? AbortSignal.timeout(8000),
  });

  // Return immediately if request succeeded, already retried, no refresh token available,
  // or if this is an auth endpoint where 401 should not trigger refresh
  if (
    response.status !== 401 ||
    hasRetried ||
    !refreshToken ||
    cleanEndpoint.includes("/api/token/refresh") ||
    cleanEndpoint.includes("/api/auth/login") ||
    cleanEndpoint.includes("/api/auth/register")
  ) {
    return response;
  }

  try {
    // Pass refresh token in request body or header depending on backend requirements
    const refreshResponse = await fetch(`${API_URL}/api/token/refresh/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refresh: refreshToken }),
      credentials: "include",
      signal: AbortSignal.timeout(5000),
    });

    if (!refreshResponse.ok) return response;

    const data = await refreshResponse.json();
    const newAccessToken = data.access; // Assuming API returns { access: "..." }

    if (!newAccessToken) return response;

    // Retry the request with the new Bearer token
    return fetchWithAuth(endpoint, options, true, newAccessToken);
  } catch (err) {
    console.error("Token refresh failed in fetchWithAuth:", err);
    return response;
  }
}
