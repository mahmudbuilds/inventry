"use client";

import {
  BarChart3Icon,
  LayersIcon,
  TrendingUpIcon,
  TruckIcon,
} from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { type KeyboardEvent, useRef, useState } from "react";
import {
  ScrollParallaxFrame,
  ScrollReveal,
  SMOOTH_EASE,
} from "./motion-primitives";

interface BarPoint {
  label: string;
  in: number;
  out: number;
}

const RANGES = ["7d", "14d", "30d"] as const;
type RangeKey = (typeof RANGES)[number];

const FLOW_DATASETS: Record<RangeKey, BarPoint[]> = {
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
    { label: "Day 3", in: 145, out: 112 },
    { label: "Day 6", in: 184, out: 138 },
    { label: "Day 9", in: 132, out: 164 },
    { label: "Day 12", in: 218, out: 146 },
    { label: "Day 15", in: 166, out: 192 },
    { label: "Day 18", in: 240, out: 158 },
    { label: "Day 21", in: 128, out: 174 },
    { label: "Day 24", in: 210, out: 196 },
    { label: "Day 27", in: 256, out: 172 },
    { label: "Today", in: 274, out: 186 },
  ],
};

const ANALYTICS_MODULES = [
  {
    id: "stock-flow",
    name: "30-Day Stock Flow",
    description:
      "Compare incoming deliveries against outgoing orders day by day.",
    icon: BarChart3Icon,
  },
  {
    id: "turnover",
    name: "Stock Turnover",
    description:
      "Spot fast movers and slow shelves by comparing sales pace to stock on hand.",
    icon: TrendingUpIcon,
  },
  {
    id: "categories",
    name: "Category Summaries",
    description:
      "See total unit counts and average unit prices grouped cleanly by category.",
    icon: LayersIcon,
  },
  {
    id: "suppliers",
    name: "Supplier Directory",
    description:
      "Keep supplier contacts linked to every SKU so reorders take one click.",
    icon: TruckIcon,
  },
];

export function NetworkShowcase() {
  const [range, setRange] = useState<RangeKey>("7d");
  const [activeBarIdx, setActiveBarIdx] = useState<number | null>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInView = useInView(chartRef, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();

  const bars = FLOW_DATASETS[range];
  const selectedBar =
    activeBarIdx !== null && bars[activeBarIdx]
      ? bars[activeBarIdx]
      : bars[bars.length - 1];

  const totalIn = bars.reduce((acc, b) => acc + b.in, 0);
  const totalOut = bars.reduce((acc, b) => acc + b.out, 0);
  const maxBarValue =
    Math.max(...bars.map((b) => Math.max(b.in, b.out)), 100) * 1.1;

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIdx =
      e.key === "ArrowRight"
        ? (idx + 1) % RANGES.length
        : (idx - 1 + RANGES.length) % RANGES.length;
    const nextKey = RANGES[nextIdx];
    setRange(nextKey);
    setActiveBarIdx(null);
    const nextTab = document.getElementById(`analytics-tab-${nextKey}`);
    nextTab?.focus();
  };

  return (
    <section
      id="analytics"
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white border-b border-[#EDE1E4]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <ScrollReveal className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#1B2021] leading-[1.08]">
              See what is moving without opening a spreadsheet
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4B505E] leading-relaxed">
              Receipts and dispatches feed straight into your charts as your
              team logs them. You do not need to export files or wait until the
              end of the month.
            </p>
          </ScrollReveal>

          {/* Range Switcher with Full ARIA Tablist Pattern */}
          <ScrollReveal delay={0.1} className="self-start lg:self-auto">
            <div
              role="tablist"
              aria-label="Preview time range"
              className="inline-flex rounded-full border border-[#EDE1E4] bg-[#FDF9FA] p-1 text-xs font-semibold"
            >
              {RANGES.map((key, idx) => {
                const active = range === key;
                return (
                  <button
                    key={key}
                    id={`analytics-tab-${key}`}
                    type="button"
                    role="tab"
                    tabIndex={active ? 0 : -1}
                    aria-selected={active}
                    aria-controls="analytics-chart-panel"
                    onClick={() => {
                      setRange(key);
                      setActiveBarIdx(null);
                    }}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`relative rounded-full px-3.5 py-2 transition-colors cursor-pointer ${
                      active
                        ? "text-white"
                        : "text-[#4B505E] hover:text-[#1B2021]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="analyticsRangePill"
                        transition={{
                          type: "spring",
                          stiffness: 440,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full bg-[#1B2021] shadow-2xs"
                      />
                    )}
                    <span className="relative z-10">
                      {key === "7d"
                        ? "7 Days"
                        : key === "14d"
                          ? "14 Days"
                          : "30 Days"}
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Scroll-Driven Chart & Hairline Module Frame */}
        <ScrollParallaxFrame>
          <div className="rounded-2xl sm:rounded-3xl border border-[#EDE1E4] bg-[#FAF3F5] overflow-hidden">
            {/* Interactive Chart Panel */}
            <div
              id="analytics-chart-panel"
              role="tabpanel"
              aria-labelledby={`analytics-tab-${range}`}
              className="p-5 sm:p-8 bg-white border-b border-[#EDE1E4]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1B2021]">
                    Incoming Restocks vs. Outgoing Dispatches
                  </h3>
                  <p className="text-xs sm:text-sm text-[#686D7A] mt-0.5">
                    Hover or tap any column to inspect that period (sample data)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold tabular-nums">
                  <div className="flex items-center gap-2 text-[#0D9468]">
                    <span className="size-2.5 rounded-full bg-[#0D9468]" />
                    <span>Stock In: +{totalIn.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#89023E]">
                    <span className="size-2.5 rounded-full bg-[#89023E]" />
                    <span>Stock Out: -{totalOut.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Active Bar Readout */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FDF9FA] px-4 py-2.5 text-xs border border-[#F2E7EA]">
                <span className="font-semibold text-[#1B2021]">
                  Showing: {selectedBar.label}
                </span>
                <div className="flex items-center gap-4 font-mono tabular-nums">
                  <span className="text-[#0D9468] font-semibold">
                    +{selectedBar.in} in
                  </span>
                  <span className="text-[#89023E] font-semibold">
                    -{selectedBar.out} out
                  </span>
                </div>
              </div>

              {/* Interactive Bar Chart — GPU-composited scaleY bars */}
              <div ref={chartRef} className="overflow-x-auto pb-1 -mx-1 px-1">
                <div
                  className="h-44 sm:h-52 flex items-end justify-between gap-2 sm:gap-2.5 pt-4 border-b border-[#EDE1E4]"
                  style={{
                    minWidth:
                      bars.length > 7 ? `${bars.length * 44}px` : undefined,
                  }}
                >
                  {bars.map((bar, i) => {
                    const isSelected =
                      activeBarIdx === i ||
                      (activeBarIdx === null && i === bars.length - 1);
                    const inPct = `${(bar.in / maxBarValue) * 100}%`;
                    const outPct = `${(bar.out / maxBarValue) * 100}%`;
                    const showHeight = shouldReduceMotion || chartInView;

                    return (
                      <button
                        key={`${range}-${bar.label}`}
                        type="button"
                        onMouseEnter={() => setActiveBarIdx(i)}
                        onFocus={() => setActiveBarIdx(i)}
                        onClick={() => setActiveBarIdx(i)}
                        aria-label={`${bar.label}: ${bar.in} units in, ${bar.out} units out`}
                        className={`flex-1 min-w-[36px] flex items-end justify-center gap-1 h-full rounded-t-md px-0.5 transition-opacity duration-150 cursor-pointer ${
                          isSelected
                            ? "opacity-100"
                            : "opacity-70 hover:opacity-100"
                        }`}
                      >
                        <motion.div
                          initial={shouldReduceMotion ? false : { scaleY: 0 }}
                          animate={{ scaleY: showHeight ? 1 : 0 }}
                          transition={{
                            duration: 0.38,
                            delay: i * 0.012,
                            ease: SMOOTH_EASE,
                          }}
                          style={{ height: inPct }}
                          className={`w-full origin-bottom rounded-t-sm transition-colors duration-150 ${
                            isSelected ? "bg-[#0D9468]" : "bg-[#0D9468]/65"
                          }`}
                        />
                        <motion.div
                          initial={shouldReduceMotion ? false : { scaleY: 0 }}
                          animate={{ scaleY: showHeight ? 1 : 0 }}
                          transition={{
                            duration: 0.38,
                            delay: i * 0.012 + 0.02,
                            ease: SMOOTH_EASE,
                          }}
                          style={{ height: outPct }}
                          className={`w-full origin-bottom rounded-t-sm transition-colors duration-150 ${
                            isSelected ? "bg-[#89023E]" : "bg-[#89023E]/55"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-between text-xs text-[#686D7A] pt-2.5 font-medium">
                <span>{bars[0]?.label}</span>
                <span>{bars[Math.floor(bars.length / 2)]?.label}</span>
                <span>{bars[bars.length - 1]?.label}</span>
              </div>
            </div>

            {/* 4 Focused Analytics Capabilities */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#EDE1E4]">
              {ANALYTICS_MODULES.map((mod, idx) => (
                <motion.div
                  key={mod.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.32,
                    delay: idx * 0.04,
                    ease: SMOOTH_EASE,
                  }}
                  className="p-6 sm:p-7 flex flex-col gap-3 sm:odd:border-r sm:border-b lg:border-b-0 border-[#EDE1E4] last:border-b-0 hover:bg-white/60 transition-colors duration-150"
                >
                  <div className="size-10 rounded-xl bg-white border border-[#EDE1E4] flex items-center justify-center text-[#89023E]">
                    <mod.icon className="size-4.5" />
                  </div>
                  <h4 className="font-heading text-base font-bold text-[#1B2021]">
                    {mod.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#4B505E] leading-relaxed">
                    {mod.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollParallaxFrame>
      </div>
    </section>
  );
}
