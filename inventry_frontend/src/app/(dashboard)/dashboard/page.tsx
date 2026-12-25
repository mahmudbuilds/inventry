import {
  AlertTriangleIcon,
  ArrowLeftRightIcon,
  BoxesIcon,
  CheckCircle2Icon,
  RefreshCwIcon,
} from "lucide-react";
import Link from "next/link";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import {
  DashboardRecentMovements,
  type StockMovementItem,
} from "@/components/dashboard-recent-movements";
import { DitherHalftoneBg } from "@/components/landing/dither-halftone-bg";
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

  const hasLowStock = stats.low_stock_count > 0;

  return (
    <SidebarInset className="bg-background">
      <SiteHeader title="Dashboard" />
      <div className="flex flex-1 flex-col pb-12">
        <div className="@container/main mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-6 px-4 py-5 sm:px-6 lg:py-7">
          {/* Signature Obsidian Halftone Command Banner */}
          <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#30343F] bg-[#161A1B] px-5 py-6 sm:px-8 sm:py-7 text-white shadow-[0_20px_50px_-24px_rgba(27,32,33,0.4)]">
            <DitherHalftoneBg variant="footer" className="opacity-85" />

            <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1B2021]/75 px-3 py-1 text-[11px] font-medium">
                  {hasLowStock ? (
                    <>
                      <span className="size-1.5 rounded-full bg-amber-400" />
                      <span className="text-amber-200">
                        {stats.low_stock_count}{" "}
                        {stats.low_stock_count === 1
                          ? "item needs"
                          : "items need"}{" "}
                        restock
                      </span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2Icon className="size-3.5 text-emerald-400" />
                      <span className="text-emerald-200">
                        All stock levels healthy
                      </span>
                    </>
                  )}
                </div>

                <div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-white">
                    Inventory Overview
                  </h2>
                  <p className="mt-1 text-sm text-slate-200/90 leading-relaxed">
                    Live stock counts, daily flow, and recent warehouse
                    activity.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1B2021]/75 px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-white hover:text-[#1B2021]"
                >
                  <BoxesIcon className="size-3.5 text-[#FFD9DA] group-hover:text-[#89023E]" />
                  <span>Catalog</span>
                </Link>
                <Link
                  href="/movements"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1B2021]/75 px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-white hover:text-[#1B2021]"
                >
                  <ArrowLeftRightIcon className="size-3.5 text-emerald-400" />
                  <span>Movements</span>
                </Link>
                <Link
                  href="/analytics/low-stock"
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                    hasLowStock
                      ? "border-amber-400/50 bg-amber-500/25 text-amber-100 hover:bg-amber-400 hover:text-[#1B2021]"
                      : "border-white/15 bg-[#1B2021]/75 text-white hover:bg-white hover:text-[#1B2021]"
                  }`}
                >
                  <AlertTriangleIcon
                    className={`size-3.5 ${
                      hasLowStock ? "text-amber-300" : "text-slate-300"
                    }`}
                  />
                  <span>
                    Low Stock
                    {hasLowStock ? ` (${stats.low_stock_count})` : ""}
                  </span>
                </Link>
                <Link
                  href="/analytics/stock-turnover"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1B2021]/75 px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-white hover:text-[#1B2021]"
                >
                  <RefreshCwIcon className="size-3.5 text-[#EA638C]" />
                  <span>Turnover</span>
                </Link>
              </div>
            </div>
          </section>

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
