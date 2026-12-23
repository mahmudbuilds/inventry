import {
  AlertTriangleIcon,
  ArrowLeftRightIcon,
  BoxesIcon,
  RefreshCwIcon,
} from "lucide-react";
import Link from "next/link";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import {
  DashboardRecentMovements,
  type StockMovementItem,
} from "@/components/dashboard-recent-movements";
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset } from "@/components/ui/sidebar";
import { fetchWithAuth } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  let stats = {
    total_products: 0,
    total_stock_units: 0,
    low_stock_count: 0,
    turnover_rate: 0,
    products_new_this_month: 0,
    products_change_pct: 0,
    units_added_this_month: 0,
    units_added_change_pct: 0,
  };

  let recentMovements: StockMovementItem[] = [];
  let stockFlow = [];

  try {
    const [overviewRes, movementsRes, stockFlowRes] = await Promise.all([
      fetchWithAuth("/api/inventory/analytics/dashboard-overview/", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      }),
      fetchWithAuth("/api/inventory/movements/history/?limit=8", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      }),
      fetchWithAuth("/api/inventory/analytics/stock-flow?days=30", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      }),
    ]);

    if (overviewRes.ok) {
      const data = await overviewRes.json();
      stats = { ...stats, ...data };
    }

    if (movementsRes.ok) {
      const moveData = await movementsRes.json();
      recentMovements = Array.isArray(moveData)
        ? moveData
        : moveData.results || [];
    }

    if (stockFlowRes.ok) {
      const flowData = await stockFlowRes.json();
      stockFlow = Array.isArray(flowData) ? flowData : [];
    }
  } catch (err) {
    console.error("Failed to load dashboard data", err);
  }

  return (
    <SidebarInset className="bg-background">
      <SiteHeader title="Dashboard" />
      <div className="flex flex-1 flex-col pb-12">
        <div className="@container/main mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-6 px-4 py-5 sm:px-6 lg:py-7">
          {/* Operational Overview Strip */}
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-foreground">
                Inventory Overview
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Live stock health, movement flow, and recent warehouse activity.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-xs font-medium text-foreground shadow-2xs transition hover:border-[#89023E]/40 hover:text-[#89023E]"
              >
                <BoxesIcon className="size-3.5 text-[#89023E]" />
                <span>Catalog</span>
              </Link>
              <Link
                href="/movements"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-xs font-medium text-foreground shadow-2xs transition hover:border-[#89023E]/40 hover:text-[#89023E]"
              >
                <ArrowLeftRightIcon className="size-3.5 text-[#0D9468]" />
                <span>Movements</span>
              </Link>
              <Link
                href="/analytics/low-stock"
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium shadow-2xs transition ${
                  stats.low_stock_count > 0
                    ? "border-amber-300 bg-amber-50/90 text-amber-900 hover:bg-amber-100/80 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200"
                    : "border-border bg-card text-foreground hover:border-[#89023E]/40 hover:text-[#89023E]"
                }`}
              >
                <AlertTriangleIcon
                  className={`size-3.5 ${
                    stats.low_stock_count > 0
                      ? "text-amber-600"
                      : "text-muted-foreground"
                  }`}
                />
                <span>
                  Low Stock
                  {stats.low_stock_count > 0
                    ? ` (${stats.low_stock_count})`
                    : ""}
                </span>
              </Link>
              <Link
                href="/analytics/stock-turnover"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-xs font-medium text-foreground shadow-2xs transition hover:border-[#89023E]/40 hover:text-[#89023E]"
              >
                <RefreshCwIcon className="size-3.5 text-[#89023E]" />
                <span>Turnover</span>
              </Link>
            </div>
          </div>

          {/* KPI Metric Strip */}
          <SectionCards {...stats} />

          {/* Stock Flow Interactive Chart */}
          <ChartAreaInteractive initialData={stockFlow} />

          {/* Recent Stock Activity */}
          <DashboardRecentMovements initialMovements={recentMovements} />
        </div>
      </div>
    </SidebarInset>
  );
}
