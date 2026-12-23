"use client";

import {
  AlertTriangleIcon,
  BarChart3Icon,
  LayersIcon,
  TrendingUpIcon,
} from "lucide-react";
import { useState } from "react";

interface BarPoint {
  label: string;
  in: number;
  out: number;
}

const FLOW_DATASETS: Record<"7d" | "14d" | "30d", BarPoint[]> = {
  "7d": [
    { label: "Mon", in: 72, out: 48 },
    { label: "Tue", in: 44, out: 62 },
    { label: "Wed", in: 94, out: 58 },
    { label: "Thu", in: 66, out: 74 },
    { label: "Fri", in: 112, out: 81 },
    { label: "Sat", in: 58, out: 64 },
    { label: "Sun", in: 84, out: 45 },
  ],
  "14d": [
    { label: "Day 1", in: 65, out: 40 },
    { label: "Day 2", in: 30, out: 55 },
    { label: "Day 3", in: 85, out: 60 },
    { label: "Day 4", in: 45, out: 70 },
    { label: "Day 5", in: 95, out: 45 },
    { label: "Day 6", in: 28, out: 76 },
    { label: "Day 7", in: 75, out: 65 },
    { label: "Day 8", in: 60, out: 90 },
    { label: "Day 9", in: 110, out: 75 },
    { label: "Day 10", in: 50, out: 60 },
    { label: "Day 11", in: 80, out: 85 },
    { label: "Day 12", in: 90, out: 50 },
    { label: "Day 13", in: 70, out: 95 },
    { label: "Day 14", in: 120, out: 80 },
  ],
  "30d": [
    { label: "Wk 1a", in: 145, out: 112 },
    { label: "Wk 1b", in: 184, out: 138 },
    { label: "Wk 1c", in: 132, out: 164 },
    { label: "Wk 2a", in: 218, out: 146 },
    { label: "Wk 2b", in: 166, out: 192 },
    { label: "Wk 2c", in: 240, out: 158 },
    { label: "Wk 3a", in: 128, out: 174 },
    { label: "Wk 3b", in: 210, out: 196 },
    { label: "Wk 3c", in: 256, out: 172 },
    { label: "Wk 4a", in: 188, out: 214 },
    { label: "Wk 4b", in: 226, out: 168 },
    { label: "Today", in: 274, out: 186 },
  ],
};

const ANALYTICS_MODULES = [
  {
    id: "stock-flow",
    name: "30-Day Stock Flow Trends",
    description:
      "Compare daily incoming deliveries against outgoing customer dispatches to see stock momentum at a glance.",
    icon: BarChart3Icon,
  },
  {
    id: "low-stock",
    name: "Low-Stock Alert Tracking",
    description:
      "Automatically flags products that reach their reorder point so your team can replenish before stock runs dry.",
    icon: AlertTriangleIcon,
  },
  {
    id: "turnover",
    name: "Stock Turnover Rate",
    description:
      "Measure how quickly inventory sells compared to on-hand stock—spotting top sellers and slow-moving shelves.",
    icon: TrendingUpIcon,
  },
  {
    id: "categories",
    name: "Category & Supplier Summaries",
    description:
      "Review total products, unit counts, and average unit prices organized cleanly by category and supplier.",
    icon: LayersIcon,
  },
];

export function NetworkShowcase() {
  const [range, setRange] = useState<"7d" | "14d" | "30d">("14d");
  const [activeBarIdx, setActiveBarIdx] = useState<number | null>(null);

  const bars = FLOW_DATASETS[range];
  const selectedBar =
    activeBarIdx !== null && bars[activeBarIdx]
      ? bars[activeBarIdx]
      : bars[bars.length - 1];

  const totalIn = bars.reduce((acc, b) => acc + b.in, 0);
  const totalOut = bars.reduce((acc, b) => acc + b.out, 0);
  const maxBarValue =
    Math.max(...bars.map((b) => Math.max(b.in, b.out)), 100) * 1.1;

  return (
    <section
      id="analytics"
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#E4E2DA]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#0E1320] leading-[1.08]">
              Clear stock intelligence without the spreadsheets
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#525A6C] leading-relaxed">
              Every receipt and dispatch feeds directly into your analytics—no
              manual exports, no formula errors, and no waiting until month-end.
            </p>
          </div>

          {/* Range Switcher */}
          <div
            role="tablist"
            aria-label="Preview time range"
            className="inline-flex self-start lg:self-auto rounded-full border border-[#E4E2DA] bg-[#F7F6F2] p-1 text-xs font-semibold"
          >
            {(["7d", "14d", "30d"] as const).map((key) => {
              const active = range === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setRange(key);
                    setActiveBarIdx(null);
                  }}
                  className={`rounded-full px-3.5 py-1.5 transition cursor-pointer ${
                    active
                      ? "bg-[#0E1320] text-white shadow-2xs"
                      : "text-[#525A6C] hover:text-[#0E1320]"
                  }`}
                >
                  {key === "7d"
                    ? "7 Days"
                    : key === "14d"
                      ? "14 Days"
                      : "30 Days"}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Chart & Hairline Module Frame */}
        <div className="rounded-2xl sm:rounded-3xl border border-[#E4E2DA] bg-[#FBFAF7] overflow-hidden">
          {/* Interactive Chart Header */}
          <div className="p-5 sm:p-8 bg-white border-b border-[#E4E2DA]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0E1320]">
                  Inbound Restocks vs. Outbound Dispatches
                </h3>
                <p className="text-xs sm:text-sm text-[#6A7285] mt-0.5">
                  Hover or tap any column to inspect daily movement totals
                  (illustrative sample data)
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold tabular-nums">
                <div className="flex items-center gap-2 text-[#0D9468]">
                  <span className="size-2.5 rounded-full bg-[#0D9468]" />
                  <span>Stock In: +{totalIn.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2 text-[#2544E8]">
                  <span className="size-2.5 rounded-full bg-[#2544E8]" />
                  <span>Stock Out: -{totalOut.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Active Bar Readout */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F7F6F2] px-4 py-2.5 text-xs border border-[#ECEAE2]">
              <span className="font-semibold text-[#0E1320]">
                Selected Period: {selectedBar.label}
              </span>
              <div className="flex items-center gap-4 font-mono tabular-nums">
                <span className="text-[#0D9468] font-semibold">
                  +{selectedBar.in} received
                </span>
                <span className="text-[#2544E8] font-semibold">
                  -{selectedBar.out} dispatched
                </span>
              </div>
            </div>

            {/* Interactive Bar Chart */}
            <div className="h-44 sm:h-52 flex items-end justify-between gap-1.5 sm:gap-2.5 pt-4 px-1 border-b border-[#E4E2DA]">
              {bars.map((bar, i) => {
                const isSelected =
                  activeBarIdx === i ||
                  (activeBarIdx === null && i === bars.length - 1);
                return (
                  <button
                    key={`${range}-${bar.label}`}
                    type="button"
                    onMouseEnter={() => setActiveBarIdx(i)}
                    onFocus={() => setActiveBarIdx(i)}
                    onClick={() => setActiveBarIdx(i)}
                    aria-label={`${bar.label}: ${bar.in} units in, ${bar.out} units out`}
                    className={`flex-1 flex items-end justify-center gap-0.5 sm:gap-1 h-full rounded-t-md px-0.5 transition-opacity cursor-pointer ${
                      isSelected
                        ? "opacity-100"
                        : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <div
                      style={{ height: `${(bar.in / maxBarValue) * 100}%` }}
                      className={`w-full rounded-t-sm transition-colors ${
                        isSelected ? "bg-[#0D9468]" : "bg-[#0D9468]/65"
                      }`}
                    />
                    <div
                      style={{ height: `${(bar.out / maxBarValue) * 100}%` }}
                      className={`w-full rounded-t-sm transition-colors ${
                        isSelected ? "bg-[#2544E8]" : "bg-[#2544E8]/55"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between text-[11px] text-[#6A7285] pt-2.5 font-medium">
              <span>{bars[0]?.label}</span>
              <span>{bars[Math.floor(bars.length / 2)]?.label}</span>
              <span>{bars[bars.length - 1]?.label}</span>
            </div>
          </div>

          {/* 4 Analytics Capabilities in Clean Hairline Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E4E2DA]">
            {ANALYTICS_MODULES.map((mod) => (
              <div
                key={mod.id}
                className="p-6 sm:p-7 flex flex-col gap-3 sm:odd:border-r sm:border-b lg:border-b-0 border-[#E4E2DA] last:border-b-0"
              >
                <div className="size-10 rounded-xl bg-white border border-[#E4E2DA] flex items-center justify-center text-[#2544E8]">
                  <mod.icon className="size-4.5" />
                </div>
                <h4 className="font-heading text-base font-bold text-[#0E1320]">
                  {mod.name}
                </h4>
                <p className="text-xs sm:text-sm text-[#525A6C] leading-relaxed">
                  {mod.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
