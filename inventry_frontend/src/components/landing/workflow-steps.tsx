"use client";

import {
  CheckIcon,
  PlusCircleIcon,
  RefreshCwIcon,
  TrendingUpIcon,
} from "lucide-react";

const STEPS = [
  {
    step: "1",
    title: "Set up your company & catalog",
    description:
      "Create your company workspace and add products with custom SKUs, categories, suppliers, unit prices, and reorder levels.",
    icon: PlusCircleIcon,
    features: [
      "Assign categories and supplier contacts to every SKU",
      "Set custom low-stock reorder thresholds",
      "Initial stock count is recorded automatically",
    ],
  },
  {
    step: "2",
    title: "Record daily stock movements",
    description:
      "Log incoming supplier deliveries and outgoing sales dispatches. Inventry checks available stock and tracks who recorded each update.",
    icon: RefreshCwIcon,
    features: [
      "Automatic checks stop overselling before it happens",
      "Full team member attribution and timestamps",
      "Add batch numbers or order notes to any movement",
    ],
  },
  {
    step: "3",
    title: "Track trends & reorder early",
    description:
      "Monitor 30-day stock flow charts, low-stock alerts, and turnover rates from one clear dashboard so shelves stay ready.",
    icon: TrendingUpIcon,
    features: [
      "Daily inbound vs. outbound volume charts",
      "Instant alerts when items hit reorder levels",
      "Turnover ratios highlight your fastest sellers",
    ],
  },
];

export function WorkflowSteps() {
  return (
    <section
      id="workflow"
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#FDF9FA] border-b border-[#EDE1E4]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#1B2021] leading-[1.08]">
            Up and running in three clear steps
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4B505E] leading-relaxed">
            Go from setting up your catalog to logging daily stock movements and
            reviewing live analytics in minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {STEPS.map((step) => (
            <div
              key={step.step}
              className="rounded-2xl sm:rounded-3xl border border-[#EDE1E4] bg-white p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F2E7EA]">
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-[#1B2021] font-heading text-sm font-bold text-white">
                    {step.step}
                  </span>
                  <div className="size-10 rounded-xl bg-[#FDF9FA] border border-[#EDE1E4] flex items-center justify-center text-[#89023E]">
                    <step.icon className="size-4.5" />
                  </div>
                </div>

                <h3 className="mt-5 font-heading text-xl font-bold text-[#1B2021] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#4B505E] leading-relaxed">
                  {step.description}
                </p>
              </div>

              <ul className="mt-6 pt-5 border-t border-[#F2E7EA] space-y-2.5">
                {step.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#30343F]"
                  >
                    <CheckIcon className="size-4 text-[#0D9468] shrink-0 mt-0.5" />
                    <span className="leading-snug">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
