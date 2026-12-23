"use client";

import {
  ArrowDownLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  BoxesIcon,
  ClockIcon,
  UserIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { SMOOTH_EASE } from "@/components/landing/motion-primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQuickCreate } from "@/context/quick-create-context";

export interface StockMovementItem {
  id: number;
  product: number;
  product_name: string;
  product_sku: string;
  movement_type: "IN" | "OUT";
  quantity: number;
  timestamp: string;
  performed_by_username?: string;
  notes?: string;
}

export function DashboardRecentMovements({
  initialMovements = [],
}: {
  initialMovements?: StockMovementItem[];
}) {
  const { open } = useQuickCreate();
  const shouldReduceMotion = useReducedMotion();
  const visibleMovements = initialMovements.slice(0, 8);

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.2, ease: SMOOTH_EASE }}
    >
      <Card className="rounded-2xl sm:rounded-3xl border border-border/90 bg-card shadow-[0_12px_36px_-24px_rgba(27,32,33,0.14)] ring-0 overflow-hidden">
        <CardHeader className="flex flex-col gap-3 border-b border-border/70 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="font-heading text-lg sm:text-xl font-semibold tracking-[-0.02em] text-foreground">
              Recent Stock Activity
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Latest deliveries and dispatches across your workspace
            </CardDescription>
          </div>
          <CardAction className="flex items-center gap-2 self-start sm:self-auto">
            <Button
              variant="outline"
              size="sm"
              className="h-8 rounded-full px-3.5 text-xs font-medium hover:border-[#89023E]/40 hover:text-[#89023E]"
              onClick={() => open("movement")}
            >
              Record Movement
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 rounded-full px-3 text-xs font-semibold gap-1 text-[#89023E] hover:bg-[#FFF0F2] hover:text-[#6E0232]"
              nativeButton={false}
              render={
                <Link href="/movements">
                  View All <ArrowRightIcon className="size-3.5" />
                </Link>
              }
            />
          </CardAction>
        </CardHeader>

        <CardContent className="px-0 pb-0">
          {visibleMovements.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center px-4">
              <div className="size-12 rounded-2xl bg-[#FFF0F2] text-[#89023E] dark:bg-primary/15 dark:text-primary flex items-center justify-center mb-3">
                <BoxesIcon className="size-6" />
              </div>
              <h3 className="font-heading text-sm font-semibold text-foreground">
                No stock activity yet
              </h3>
              <p className="text-xs text-muted-foreground mt-1 max-w-sm">
                Use Quick Create or Record Movement to log your first delivery
                or outgoing order.
              </p>
              <Button
                size="sm"
                className="mt-4 rounded-full bg-[#1B2021] px-4 text-white hover:bg-[#89023E] text-xs"
                onClick={() => open("movement")}
              >
                Record Movement
              </Button>
            </div>
          ) : (
            <>
              {/* Mobile Stacked Activity List (< md) */}
              <div className="divide-y divide-border/70 md:hidden">
                {visibleMovements.map((m) => {
                  const isIn = m.movement_type === "IN";
                  const dateStr = new Date(m.timestamp).toLocaleString(
                    "en-US",
                    {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    },
                  );

                  return (
                    <div key={m.id} className="p-4 space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span
                            className={`mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg ${
                              isIn
                                ? "bg-emerald-50 text-[#0D9468] dark:bg-emerald-950/50 dark:text-emerald-300"
                                : "bg-[#FFF0F2] text-[#89023E] dark:bg-primary/15 dark:text-primary"
                            }`}
                          >
                            {isIn ? (
                              <ArrowDownLeftIcon className="size-4" />
                            ) : (
                              <ArrowUpRightIcon className="size-4" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-foreground truncate">
                              {m.product_name || `Product #${m.product}`}
                            </div>
                            {m.product_sku && (
                              <div className="font-mono text-[11px] text-muted-foreground">
                                {m.product_sku}
                              </div>
                            )}
                          </div>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums ${
                            isIn
                              ? "bg-emerald-50 text-[#0D9468] dark:bg-emerald-950/50 dark:text-emerald-300"
                              : "bg-[#FFF0F2] text-[#89023E] dark:bg-primary/15 dark:text-primary"
                          }`}
                        >
                          {isIn
                            ? `+${m.quantity.toLocaleString()}`
                            : `-${m.quantity.toLocaleString()}`}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pl-10 text-[11px] text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <UserIcon className="size-3" />
                          {m.performed_by_username || "Team"}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <ClockIcon className="size-3" />
                          {dateStr}
                        </span>
                      </div>

                      {m.notes && (
                        <p className="pl-10 text-xs text-muted-foreground line-clamp-1">
                          {m.notes}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Desktop & Tablet Crisp Table (md+) */}
              <div className="hidden md:block overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-[#FAF3F5]/80 hover:bg-[#FAF3F5]/80 dark:bg-muted/40 dark:hover:bg-muted/40">
                      <TableHead className="w-[150px] pl-6 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                        Type
                      </TableHead>
                      <TableHead className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                        Product
                      </TableHead>
                      <TableHead className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground text-right">
                        Quantity
                      </TableHead>
                      <TableHead className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                        Recorded By
                      </TableHead>
                      <TableHead className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                        Date &amp; Time
                      </TableHead>
                      <TableHead className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground pr-6">
                        Notes
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {visibleMovements.map((m) => {
                      const isIn = m.movement_type === "IN";
                      const dateStr = new Date(m.timestamp).toLocaleString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        },
                      );

                      return (
                        <TableRow
                          key={m.id}
                          className="hover:bg-[#FDF9FA] dark:hover:bg-muted/30 transition-colors"
                        >
                          <TableCell className="pl-6 font-medium">
                            <Badge
                              variant="outline"
                              className={
                                isIn
                                  ? "bg-emerald-50 text-[#0D9468] border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800 gap-1 text-xs"
                                  : "bg-[#FFF0F2] text-[#89023E] border-[#F3C6D4] dark:bg-primary/15 dark:text-primary dark:border-primary/30 gap-1 text-xs"
                              }
                            >
                              {isIn ? (
                                <ArrowDownLeftIcon className="size-3" />
                              ) : (
                                <ArrowUpRightIcon className="size-3" />
                              )}
                              {isIn ? "Stock In" : "Stock Out"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="font-medium text-sm text-foreground">
                                {m.product_name || `Product #${m.product}`}
                              </span>
                              {m.product_sku && (
                                <span className="text-xs text-muted-foreground font-mono">
                                  {m.product_sku}
                                </span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="text-right font-mono font-semibold text-sm tabular-nums">
                            <span
                              className={
                                isIn
                                  ? "text-[#0D9468] dark:text-emerald-400"
                                  : "text-foreground"
                              }
                            >
                              {isIn
                                ? `+${m.quantity.toLocaleString()}`
                                : `-${m.quantity.toLocaleString()}`}
                            </span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              <UserIcon className="size-3.5" />
                              <span>{m.performed_by_username || "Team"}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums">
                              <ClockIcon className="size-3.5" />
                              <span>{dateStr}</span>
                            </div>
                          </TableCell>
                          <TableCell className="pr-6 text-xs text-muted-foreground max-w-[220px] truncate">
                            {m.notes || "—"}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
