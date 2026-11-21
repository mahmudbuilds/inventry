import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LandingPage } from "@/components/landing/landing-page";
import { fetchWithAuth } from "@/lib/api";

export const dynamic = "force-dynamic";

async function getAuthUser() {
  try {
    const cookieStore = await cookies();
    const hasAuthCookie =
      Boolean(cookieStore.get("access_token")?.value) ||
      Boolean(cookieStore.get("refresh_token")?.value);

    // Avoid blocking SSR on a cold-starting backend for unauthenticated visitors
    if (!hasAuthCookie) {
      return null;
    }

    const res = await fetchWithAuth("/api/auth/me", {
      credentials: "include",
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Unauthenticated, timed out, or backend cold-starting
  }
  return null;
}

export default async function RootPage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string; landing?: string }>;
}) {
  const resolvedParams = await searchParams;
  const user = await getAuthUser();

  // If user is authenticated and hasn't explicitly requested the landing preview,
  // redirect directly to the authenticated console:
  if (
    user &&
    resolvedParams.preview !== "true" &&
    resolvedParams.landing !== "true"
  ) {
    redirect("/dashboard");
  }

  return <LandingPage user={user} />;
}
