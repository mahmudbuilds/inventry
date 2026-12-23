"use client";

import {
  ArrowRightIcon,
  CheckIcon,
  PlusCircleIcon,
  RefreshCwIcon,
  TrendingUpIcon,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import {
  ScrollReveal,
  SMOOTH_EASE,
} from "@/components/landing/motion-primitives";

const STEPS = [
  {
    step: "1",
    title: "Set up your catalog",
    description:
      "Create your company workspace and add products with SKUs, categories, suppliers, prices, and reorder levels.",
    icon: PlusCircleIcon,
    features: [
      "Link categories and supplier contacts to each SKU",
      "Set a reorder level per product",
      "Starting stock is logged automatically",
    ],
  },
  {
    step: "2",
    title: "Log daily stock changes",
    description:
      "Record deliveries coming in and orders going out. Inventry checks available stock and tags who made each update.",
    icon: RefreshCwIcon,
    features: [
      "Built-in checks stop overselling",
      "Every update saves the team member and time",
      "Add batch numbers or order notes when needed",
    ],
  },
  {
    step: "3",
    title: "Watch trends and restock early",
    description:
      "Check 30-day stock charts, low-stock flags, and turnover rates in one view so you never get caught short.",
    icon: TrendingUpIcon,
    features: [
      "Daily incoming vs. outgoing volume charts",
      "Immediate alerts when items hit reorder levels",
      "Turnover rates show your fastest sellers",
    ],
  },
];

const INCLUDED_ITEMS = [
  "No credit card required to sign up",
  "Private workspace isolated to your company",
  "Full product catalog, categories & suppliers",
  "Complete Stock In / Stock Out history",
  "Admin & Staff accounts with role controls",
  "Works in desktop and mobile browsers",
];

export function WorkflowSteps() {
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 82%", "end 45%"],
  });

  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="workflow"
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#FDF9FA] border-b border-[#EDE1E4]"
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="max-w-2xl mb-12 sm:mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#1B2021] leading-[1.08]">
            Up and running in three steps
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4B505E] leading-relaxed">
            Set up your catalog, start logging stock changes, and check live
            numbers in a few minutes.
          </p>
        </ScrollReveal>

        {/* Scroll-driven horizontal progress rail on desktop */}
        <div ref={trackRef} className="relative">
          <div className="hidden lg:block mb-6 px-12">
            <div className="relative h-1 rounded-full bg-[#EDE1E4] overflow-hidden">
              <motion.div
                style={shouldReduceMotion ? undefined : { scaleX: smoothScale }}
                className="absolute inset-0 origin-left bg-gradient-to-r from-[#89023E] via-[#EA638C] to-[#89023E] rounded-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {STEPS.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: SMOOTH_EASE,
                }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -4,
                        transition: {
                          type: "spring",
                          stiffness: 320,
                          damping: 26,
                        },
                      }
                }
                className="rounded-2xl sm:rounded-3xl border border-[#EDE1E4] bg-white p-6 sm:p-8 flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(137,2,62,0.18)]"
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
              </motion.div>
            ))}
          </div>
        </div>

        {/* Transparent Free-to-Start Clarity Band */}
        <ScrollReveal delay={0.08} className="mt-12 sm:mt-16">
          <div className="rounded-2xl sm:rounded-3xl border border-[#EDE1E4] bg-white p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#1B2021]">
                Free to start. No credit card required.
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#4B505E] leading-relaxed">
                Open your company workspace right away with full access to
                inventory tracking, reorder alerts, analytics, and team roles—no
                sales call or trial lock-in.
              </p>
              <Link
                href="/signup"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1B2021] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#89023E] group"
              >
                <span>Create Free Account</span>
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-6 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-[#F2E7EA]">
              {INCLUDED_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#30343F]"
                >
                  <span className="size-5 rounded-full bg-emerald-50 text-[#0D9468] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckIcon className="size-3" />
                  </span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
