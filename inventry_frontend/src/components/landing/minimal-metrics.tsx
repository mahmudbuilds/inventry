"use client";

import { motion, useReducedMotion } from "motion/react";

interface Metric {
  value: string;
  label: string;
  description: string;
}

const METRICS: Metric[] = [
  {
    value: "< 1 sec",
    label: "Sync Speed",
    description:
      "Stock additions and order dispatches update across your workspace right away.",
  },
  {
    value: "0.00%",
    label: "Double-Selling",
    description:
      "Built-in stock checks stop orders from promising items that are already gone.",
  },
  {
    value: "99.99%",
    label: "Always Ready",
    description:
      "Dependable everyday availability so warehouse and store operations never stall.",
  },
  {
    value: "100%",
    label: "Private Workspace",
    description:
      "Your products, supplier contacts, and company records stay strictly isolated.",
  },
];

export function MinimalMetrics() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="metrics"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E4E2DA] bg-white"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-[#E4E2DA] border-y border-[#E4E2DA]">
          {METRICS.map((item, i) => (
            <motion.div
              key={item.label}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.45,
                delay: i * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`py-8 sm:p-7 flex flex-col gap-2 ${
                i % 2 === 0 ? "sm:border-r lg:border-r" : "lg:border-r"
              } ${i < 2 ? "sm:border-b lg:border-b-0" : ""} ${
                i === 3 ? "lg:border-r-0" : ""
              } border-[#E4E2DA]`}
            >
              <div className="font-heading text-4xl sm:text-5xl font-bold tracking-tight tabular-nums text-[#0E1320]">
                {item.value}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#2544E8] mt-1">
                {item.label}
              </div>
              <p className="text-sm text-[#525A6C] leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
