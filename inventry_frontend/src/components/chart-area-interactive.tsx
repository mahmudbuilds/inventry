"use client";

import { ArrowDownLeftIcon, ArrowUpRightIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { SMOOTH_EASE } from "@/components/landing/motion-primitives";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useIsMobile } from "@/hooks/use-mobile";
import { apiFetch } from "@/lib/api-client";

interface StockFlowPoint {
  date: string;
  stock_in: number;
  stock_out: number;
}

const chartConfig = {
  stock_in: {
    label: "Stock In (Restock)",
    color: "#0D9468",
  },
  stock_out: {
    label: "Stock Out (Dispatched)",
    color: "#89023E",
  },
} satisfies ChartConfig;

export function ChartAreaInteractive({
  initialDays = "30d",
  initialData = [],
}: {
  initialDays?: string;
  initialData?: StockFlowPoint[];
}) {
  const isMobile = useIsMobile();
  const shouldReduceMotion = useReducedMotion();
  const [timeRange, setTimeRange] = React.useState(initialDays);
  const [data, setData] = React.useState<StockFlowPoint[]>(initialData);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (isMobile && timeRange === "90d") {
      setTimeRange("7d");
    }
  }, [isMobile, timeRange]);

  React.useEffect(() => {
    if (timeRange === initialDays) return;

    let isMounted = true;
    async function loadFlowData() {
      setLoading(true);
      const days = timeRange === "7d" ? "7" : timeRange === "90d" ? "90" : "30";
      try {
        const res = await apiFetch(
          `/api/inventory/analytics/stock-flow?days=${days}`,
          { headers: { Accept: "application/json" } },
        );
        if (res.ok) {
          const json = await res.json();
          if (isMounted) {
            setData(Array.isArray(json) ? json : []);
          }
        }
      } catch (err) {
        console.error("Failed to fetch stock flow analytics", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadFlowData();
    return () => {
      isMounted = false;
    };
  }, [initialDays, timeRange]);

  const totalIn = React.useMemo(
    () => data.reduce((acc, curr) => acc + (curr.stock_in || 0), 0),
    [data],
  );
  const totalOut = React.useMemo(
    () => data.reduce((acc, curr) => acc + (curr.stock_out || 0), 0),
    [data],
  );
  const netFlow = totalIn - totalOut;

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, delay: 0.04, ease: SMOOTH_EASE }}
    >
      <Card className="@container/card rounded-2xl sm:rounded-3xl border border-border/90 bg-card shadow-[0_12px_36px_-24px_rgba(27,32,33,0.14)] ring-0 overflow-hidden">
        <CardHeader className="flex flex-col gap-4 border-b border-border/70 pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2.5">
            <div>
              <CardTitle className="font-heading text-lg sm:text-xl font-semibold tracking-[-0.02em] text-foreground">
                Stock Flow Activity
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                Daily deliveries compared against outgoing orders
              </CardDescription>
            </div>

            {/* Summary Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs font-semibold tabular-nums">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 text-[#0D9468] dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                <ArrowDownLeftIcon className="size-3.5" />+
                {totalIn.toLocaleString()} In
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F2] border border-[#F3C6D4]/80 px-2.5 py-1 text-[#89023E] dark:border-primary/30 dark:bg-primary/15 dark:text-primary">
                <ArrowUpRightIcon className="size-3.5" />-
                {totalOut.toLocaleString()} Out
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-muted-foreground">
                Net{" "}
                {netFlow >= 0
                  ? `+${netFlow.toLocaleString()}`
                  : netFlow.toLocaleString()}
              </span>
            </div>
          </div>

          <CardAction className="self-start">
            <ToggleGroup
              value={[timeRange]}
              onValueChange={(value) => {
                if (value[0]) setTimeRange(value[0]);
              }}
              variant="outline"
              className="hidden rounded-full bg-muted/50 p-1 *:data-[slot=toggle-group-item]:rounded-full! *:data-[slot=toggle-group-item]:border-0! *:data-[slot=toggle-group-item]:px-3.5! *:data-[slot=toggle-group-item]:data-[pressed]:bg-[#1B2021]! *:data-[slot=toggle-group-item]:data-[pressed]:text-white! text-xs @[720px]/card:flex"
            >
              <ToggleGroupItem value="7d">7 Days</ToggleGroupItem>
              <ToggleGroupItem value="30d">30 Days</ToggleGroupItem>
              <ToggleGroupItem value="90d">90 Days</ToggleGroupItem>
            </ToggleGroup>
            <Select
              value={timeRange}
              onValueChange={(value) => {
                if (value) setTimeRange(value);
              }}
            >
              <SelectTrigger
                className="flex w-36 rounded-full text-xs @[720px]/card:hidden"
                size="sm"
                aria-label="Select date range"
              >
                <SelectValue placeholder="Last 30 days" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
          </CardAction>
        </CardHeader>

        <CardContent className="px-2 pt-5 sm:px-6">
          {loading ? (
            <div className="h-[260px] sm:h-[290px] w-full flex flex-col justify-end gap-2 p-4">
              <Skeleton className="h-full w-full rounded-xl" />
            </div>
          ) : data.length === 0 ? (
            <div className="h-[240px] sm:h-[270px] w-full flex flex-col items-center justify-center text-center p-6 border border-dashed rounded-2xl border-border bg-muted/25">
              <p className="text-sm font-semibold text-foreground">
                No stock changes logged in this window
              </p>
              <p className="text-xs text-muted-foreground mt-1 max-w-sm">
                Log a supplier delivery or outgoing order to see your daily
                chart update here.
              </p>
            </div>
          ) : (
            <ChartContainer
              config={chartConfig}
              className="aspect-auto h-[250px] sm:h-[290px] w-full"
            >
              <AreaChart
                data={data}
                margin={{ top: 12, right: 12, left: -16, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="fillStockIn" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="var(--color-stock_in)"
                      stopOpacity={0.32}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-stock_in)"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                  <linearGradient id="fillStockOut" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EA638C" stopOpacity={0.32} />
                    <stop
                      offset="95%"
                      stopColor="var(--color-stock_out)"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  vertical={false}
                  strokeDasharray="3 3"
                  opacity={0.35}
                />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                  minTickGap={26}
                  tickFormatter={(value) => {
                    if (!value) return "";
                    const parts = String(value).split("-").map(Number);
                    const date =
                      parts.length === 3 && !Number.isNaN(parts[0])
                        ? new Date(parts[0], parts[1] - 1, parts[2])
                        : new Date(value);
                    return date.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    });
                  }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  allowDecimals={false}
                />
                <ChartTooltip
                  cursor={{ stroke: "var(--border)", strokeWidth: 1 }}
                  content={
                    <ChartTooltipContent
                      labelFormatter={(value) => {
                        if (!value) return "";
                        const parts = String(value).split("-").map(Number);
                        const date =
                          parts.length === 3 && !Number.isNaN(parts[0])
                            ? new Date(parts[0], parts[1] - 1, parts[2])
                            : new Date(value);
                        return date.toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        });
                      }}
                      indicator="dot"
                    />
                  }
                />
                <Area
                  dataKey="stock_in"
                  type="monotone"
                  fill="url(#fillStockIn)"
                  stroke="var(--color-stock_in)"
                  strokeWidth={2.25}
                  name="Stock In"
                  isAnimationActive={!shouldReduceMotion}
                  animationDuration={380}
                  animationEasing="ease-out"
                />
                <Area
                  dataKey="stock_out"
                  type="monotone"
                  fill="url(#fillStockOut)"
                  stroke="var(--color-stock_out)"
                  strokeWidth={2.25}
                  name="Stock Out"
                  isAnimationActive={!shouldReduceMotion}
                  animationDuration={380}
                  animationEasing="ease-out"
                />
              </AreaChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
