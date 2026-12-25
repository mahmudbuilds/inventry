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
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { SMOOTH_EASE } from "@/components/landing/motion-primitives";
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
  const shouldReduceMotion = useReducedMotion();
  const isProductsUp = products_change_pct >= 0;
  const isUnitsUp = units_added_change_pct >= 0;

  const cardMotion = (index: number) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.22,
      delay: index * 0.025,
      ease: SMOOTH_EASE,
    },
  });

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 @5xl/main:grid-cols-4">
      {/* 1. Total Products */}
      <motion.div {...cardMotion(0)} className="h-full">
        <Link
          href="/products"
          className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border/90 bg-card p-5 sm:p-6 shadow-[0_8px_28px_-18px_rgba(27,32,33,0.12)] transition-[transform,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#89023E]/40 hover:shadow-[0_16px_36px_-18px_rgba(137,2,62,0.18)]"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#89023E] via-[#EA638C] to-transparent opacity-80"
          />
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-[#FFF0F2] text-[#89023E] dark:bg-primary/15 dark:text-primary">
                <BoxesIcon className="size-4.5" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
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

          <div className="mt-6">
            <div className="font-heading text-3xl sm:text-[2.15rem] font-semibold tracking-[-0.035em] text-foreground tabular-nums leading-none">
              {total_products.toLocaleString()}
            </div>
            <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
              <span className="text-muted-foreground truncate">
                {products_new_this_month} added this month
              </span>
              <ArrowUpRightIcon className="size-3.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#89023E] shrink-0" />
            </div>
          </div>
        </Link>
      </motion.div>

      {/* 2. Total Stock Units */}
      <motion.div {...cardMotion(1)} className="h-full">
        <Link
          href="/movements"
          className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border/90 bg-card p-5 sm:p-6 shadow-[0_8px_28px_-18px_rgba(27,32,33,0.12)] transition-[transform,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#0D9468]/45 hover:shadow-[0_16px_36px_-18px_rgba(13,148,104,0.16)]"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0D9468] to-transparent opacity-80"
          />
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-50 text-[#0D9468] dark:bg-emerald-950/60 dark:text-emerald-400">
                <LayersIcon className="size-4.5" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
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

          <div className="mt-6">
            <div className="font-heading text-3xl sm:text-[2.15rem] font-semibold tracking-[-0.035em] text-foreground tabular-nums leading-none">
              {total_stock_units.toLocaleString()}
            </div>
            <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
              <span className="text-muted-foreground truncate">
                {units_added_this_month.toLocaleString()} received this month
              </span>
              <ArrowUpRightIcon className="size-3.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0D9468] shrink-0" />
            </div>
          </div>
        </Link>
      </motion.div>

      {/* 3. Low Stock Items */}
      <motion.div {...cardMotion(2)} className="h-full">
        <Link
          href="/analytics/low-stock"
          className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-card p-5 sm:p-6 shadow-[0_8px_28px_-18px_rgba(27,32,33,0.12)] transition-[transform,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-18px_rgba(27,32,33,0.16)] ${
            low_stock_count > 0
              ? "border-amber-300/90 hover:border-amber-400 dark:border-amber-700/60"
              : "border-border/90 hover:border-[#0D9468]/40"
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 h-[2px] ${
              low_stock_count > 0
                ? "bg-gradient-to-r from-amber-500 to-transparent"
                : "bg-gradient-to-r from-[#0D9468] to-transparent opacity-60"
            }`}
          />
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
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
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

          <div className="mt-6">
            <div className="font-heading text-3xl sm:text-[2.15rem] font-semibold tracking-[-0.035em] text-foreground tabular-nums leading-none">
              {low_stock_count.toLocaleString()}
            </div>
            <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
              <span className="text-muted-foreground truncate">
                {low_stock_count > 0
                  ? `${low_stock_count} ${low_stock_count === 1 ? "item" : "items"} at or below reorder level`
                  : "All items above reorder level"}
              </span>
              <ArrowUpRightIcon className="size-3.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#89023E] shrink-0" />
            </div>
          </div>
        </Link>
      </motion.div>

      {/* 4. Stock Turnover Rate — Signature Obsidian Accent Card */}
      <motion.div {...cardMotion(3)} className="h-full">
        <Link
          href="/analytics/stock-turnover"
          className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#30343F] bg-[#1B2021] p-5 sm:p-6 text-white shadow-[0_14px_34px_-18px_rgba(27,32,33,0.45)] transition-[transform,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#EA638C]/50 hover:shadow-[0_18px_40px_-16px_rgba(137,2,62,0.35)]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_95%_5%,rgba(137,2,62,0.38),transparent_70%)] opacity-85 transition-opacity duration-150 group-hover:opacity-100"
          />
          <div className="relative z-10 flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-[#EA638C]">
                <ActivityIcon className="size-4.5" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-300">
                Turnover Rate
              </span>
            </div>
            <Badge
              variant="outline"
              className="border-[#EA638C]/35 bg-[#89023E]/25 text-[#FFD9DA] gap-1"
            >
              Pace
            </Badge>
          </div>

          <div className="relative z-10 mt-6">
            <div className="font-heading text-3xl sm:text-[2.15rem] font-semibold tracking-[-0.035em] text-white tabular-nums leading-none">
              {turnover_rate.toFixed(2)}
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
              <span className="text-slate-300 truncate">
                {turnover_rate > 0
                  ? "How fast stock is moving"
                  : "Steady movement pace"}
              </span>
              <ArrowUpRightIcon className="size-3.5 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFD9DA] shrink-0" />
            </div>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}
