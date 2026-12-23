"use client";

import {
  ActivityIcon,
  AlertTriangleIcon,
  ArrowUpRightIcon,
  BoxesIcon,
  CheckCircle2Icon,
  LayersIcon,
  TrendingDownIcon,
  TrendingUpIcon,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

interface SectionCardsProps {
  total_products?: number;
  total_stock_units?: number;
  low_stock_count?: number;
  turnover_rate?: number;
  products_new_this_month?: number;
  products_change_pct?: number;
  units_added_this_month?: number;
  units_added_change_pct?: number;
}

export function SectionCards({
  total_products = 0,
  total_stock_units = 0,
  low_stock_count = 0,
  turnover_rate = 0,
  products_new_this_month = 0,
  products_change_pct = 0,
  units_added_this_month = 0,
  units_added_change_pct = 0,
}: SectionCardsProps) {
  const isProductsUp = products_change_pct >= 0;
  const isUnitsUp = units_added_change_pct >= 0;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 @5xl/main:grid-cols-4">
      {/* 1. Total Products */}
      <Link
        href="/products"
        className="group flex flex-col justify-between rounded-2xl border border-border/90 bg-card p-5 shadow-[0_1px_2px_rgba(27,32,33,0.04)] transition-all duration-200 hover:border-[#89023E]/35 hover:shadow-[0_12px_28px_-14px_rgba(27,32,33,0.12)]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#FFF0F2] text-[#89023E] dark:bg-primary/15 dark:text-primary">
              <BoxesIcon className="size-4.5" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Total Products
            </span>
          </div>
          <Badge
            variant="outline"
            className={
              isProductsUp
                ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 gap-1"
                : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300 gap-1"
            }
          >
            {isProductsUp ? (
              <TrendingUpIcon className="size-3" />
            ) : (
              <TrendingDownIcon className="size-3" />
            )}
            <span className="tabular-nums">
              {isProductsUp
                ? `+${products_change_pct}%`
                : `${products_change_pct}%`}
            </span>
          </Badge>
        </div>

        <div className="mt-5">
          <div className="font-heading text-3xl font-bold tracking-tight text-foreground tabular-nums">
            {total_products.toLocaleString()}
          </div>
          <div className="mt-3 pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
            <span className="text-muted-foreground truncate">
              {products_new_this_month} added this month
            </span>
            <ArrowUpRightIcon className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#89023E] shrink-0" />
          </div>
        </div>
      </Link>

      {/* 2. Total Stock Units */}
      <Link
        href="/movements"
        className="group flex flex-col justify-between rounded-2xl border border-border/90 bg-card p-5 shadow-[0_1px_2px_rgba(27,32,33,0.04)] transition-all duration-200 hover:border-[#89023E]/35 hover:shadow-[0_12px_28px_-14px_rgba(27,32,33,0.12)]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-50 text-[#0D9468] dark:bg-emerald-950/60 dark:text-emerald-400">
              <LayersIcon className="size-4.5" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Stock Units
            </span>
          </div>
          <Badge
            variant="outline"
            className={
              isUnitsUp
                ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 gap-1"
                : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300 gap-1"
            }
          >
            {isUnitsUp ? (
              <TrendingUpIcon className="size-3" />
            ) : (
              <TrendingDownIcon className="size-3" />
            )}
            <span className="tabular-nums">
              {isUnitsUp
                ? `+${units_added_change_pct}%`
                : `${units_added_change_pct}%`}
            </span>
          </Badge>
        </div>

        <div className="mt-5">
          <div className="font-heading text-3xl font-bold tracking-tight text-foreground tabular-nums">
            {total_stock_units.toLocaleString()}
          </div>
          <div className="mt-3 pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
            <span className="text-muted-foreground truncate">
              {units_added_this_month.toLocaleString()} units received this
              month
            </span>
            <ArrowUpRightIcon className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#89023E] shrink-0" />
          </div>
        </div>
      </Link>

      {/* 3. Low Stock Items */}
      <Link
        href="/analytics/low-stock"
        className={`group flex flex-col justify-between rounded-2xl border bg-card p-5 shadow-[0_1px_2px_rgba(27,32,33,0.04)] transition-all duration-200 hover:shadow-[0_12px_28px_-14px_rgba(27,32,33,0.12)] ${
          low_stock_count > 0
            ? "border-amber-300/90 hover:border-amber-400 dark:border-amber-700/60"
            : "border-border/90 hover:border-[#89023E]/35"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`flex size-9 items-center justify-center rounded-xl ${
                low_stock_count > 0
                  ? "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400"
                  : "bg-emerald-50 text-[#0D9468] dark:bg-emerald-950/60 dark:text-emerald-400"
              }`}
            >
              {low_stock_count > 0 ? (
                <AlertTriangleIcon className="size-4.5" />
              ) : (
                <CheckCircle2Icon className="size-4.5" />
              )}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Low Stock
            </span>
          </div>
          <Badge
            variant="outline"
            className={
              low_stock_count > 0
                ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300 gap-1"
                : "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 gap-1"
            }
          >
            {low_stock_count > 0 ? "Needs Restock" : "Healthy"}
          </Badge>
        </div>

        <div className="mt-5">
          <div className="font-heading text-3xl font-bold tracking-tight text-foreground tabular-nums">
            {low_stock_count.toLocaleString()}
          </div>
          <div className="mt-3 pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
            <span className="text-muted-foreground truncate">
              {low_stock_count > 0
                ? `${low_stock_count} item${low_stock_count === 1 ? "" : "s"} at or below reorder point`
                : "All stock levels above reorder point"}
            </span>
            <ArrowUpRightIcon className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#89023E] shrink-0" />
          </div>
        </div>
      </Link>

      {/* 4. Stock Turnover Rate */}
      <Link
        href="/analytics/stock-turnover"
        className="group flex flex-col justify-between rounded-2xl border border-border/90 bg-card p-5 shadow-[0_1px_2px_rgba(27,32,33,0.04)] transition-all duration-200 hover:border-[#89023E]/35 hover:shadow-[0_12px_28px_-14px_rgba(27,32,33,0.12)]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-muted text-foreground">
              <ActivityIcon className="size-4.5" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Turnover Rate
            </span>
          </div>
          <Badge
            variant="outline"
            className="border-border bg-muted/60 text-foreground gap-1"
          >
            Velocity
          </Badge>
        </div>

        <div className="mt-5">
          <div className="font-heading text-3xl font-bold tracking-tight text-foreground tabular-nums">
            {turnover_rate.toFixed(2)}
          </div>
          <div className="mt-3 pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
            <span className="text-muted-foreground truncate">
              {turnover_rate > 0
                ? "Active outbound-to-stock ratio"
                : "Steady outbound-to-stock ratio"}
            </span>
            <ArrowUpRightIcon className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#89023E] shrink-0" />
          </div>
        </div>
      </Link>
    </div>
  );
}
