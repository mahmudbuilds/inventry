"use client";

import { motion, useReducedMotion } from "motion/react";
import { SMOOTH_EASE } from "@/components/landing/motion-primitives";

interface Metric {
  index: string;
  value: string;
  label: string;
  description: string;
}

const METRICS: Metric[] = [
  {
    index: "01",
    value: "< 1 sec",
    label: "Live Updates",
    description:
      "Every delivery and dispatch shows up across your workspace right away.",
  },
  {
    index: "02",
    value: "0.00%",
    label: "Double-Selling",
    description:
      "Stock checks catch shortfalls before an order promises items you do not have.",
  },
  {
    index: "03",
    value: "99.99%",
    label: "Always Ready",
    description:
      "Built for busy shifts so your warehouse and counter never wait on the screen.",
  },
  {
    index: "04",
    value: "100%",
    label: "Private Workspace",
    description:
      "Your catalog, vendor contacts, and stock records stay private to your business.",
  },
];

export function MinimalMetrics() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="metrics"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#161A1B] text-white border-y border-white/10 overflow-hidden"
    >
      {/* Subtle architectural burgundy-rose radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_15%_0%,rgba(137,2,62,0.28),transparent_70%),radial-gradient(50%_70%_at_85%_100%,rgba(234,99,140,0.14),transparent_70%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-white/10 rounded-3xl border border-white/12 bg-white/[0.03] backdrop-blur-sm overflow-hidden">
          {METRICS.map((item, i) => (
            <motion.div
              key={item.label}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 20, filter: "blur(4px)" }
              }
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
                ease: SMOOTH_EASE,
              }}
              className={`p-7 sm:p-8 flex flex-col justify-between gap-5 transition-colors duration-300 hover:bg-white/[0.04] ${
                i % 2 === 0 ? "sm:border-r lg:border-r" : "lg:border-r"
              } ${i < 2 ? "sm:border-b lg:border-b-0" : ""} ${
                i === 3 ? "lg:border-r-0" : ""
              } border-white/10`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[#EA638C]">
                <span>{item.index}</span>
                <span className="h-px w-8 bg-white/15" />
              </div>

              <div>
                <div className="font-heading text-4xl sm:text-[2.85rem] font-semibold tracking-[-0.04em] tabular-nums text-white leading-none">
                  {item.value}
                </div>
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FFD9DA] mt-3">
                  {item.label}
                </div>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
