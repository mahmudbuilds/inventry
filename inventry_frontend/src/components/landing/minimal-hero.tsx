"use client";

import {
  ArrowDownIcon,
  ArrowRightIcon,
  CheckIcon,
  PackageCheckIcon,
  TruckIcon,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import warehouseRobotics from "@/assets/warehouse-robotics.jpg";
import { DitherHalftoneBg } from "./dither-halftone-bg";

const HERO_PROOFS = [
  "Zero double-selling",
  "Full stock history trail",
  "Instant low-stock alerts",
];

const HERO_METRICS = [
  { value: "99.9%", label: "Stock Accuracy", tone: "text-white" },
  { value: "Instant", label: "Real-Time Sync", tone: "text-[#8FB0FF]" },
  { value: "Zero", label: "Oversold Orders", tone: "text-emerald-400" },
  { value: "24/7", label: "Reorder Monitoring", tone: "text-white" },
];

export function MinimalHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yVisual = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const scaleVisual = useTransform(scrollYProgress, [0, 0.85], [0.985, 1.015]);

  return (
    <section
      id="hero-section"
      ref={containerRef}
      className="relative overflow-hidden bg-[#07090F] text-white pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28"
    >
      {/* Animated Bayer-dithered / halftone wave background */}
      <DitherHalftoneBg variant="hero" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Headline Block */}
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-4xl sm:text-6xl lg:text-[4.75rem] font-semibold tracking-[-0.035em] leading-[1.03] text-white"
          >
            Never run out of stock.
            <span className="block text-[#9EB9FF] mt-1 sm:mt-2">
              Never oversell.
            </span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-6 text-base sm:text-lg lg:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed"
          >
            Inventry keeps your stock counts accurate across every product,
            category, and order dispatch—so your warehouse and sales teams
            always see the exact same numbers.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto"
          >
            <Link
              href="/signup"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#090D16] shadow-[0_12px_32px_-8px_rgba(37,68,232,0.55)] transition hover:bg-slate-100 active:scale-[0.98]"
            >
              <span>Create Free Account</span>
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#engine"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-[#0B1120]/65 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/14 hover:border-white/40"
            >
              <span>Try Live Stock Simulator</span>
            </a>
          </motion.div>

          {/* Clean Inline Proof Strip */}
          <motion.ul
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-slate-200"
          >
            {HERO_PROOFS.map((proof) => (
              <li key={proof} className="inline-flex items-center gap-2">
                <span className="inline-flex size-4 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400">
                  <CheckIcon className="size-3" />
                </span>
                <span>{proof}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Architectural Command Showcase Frame */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  y: yVisual,
                  scale: scaleVisual,
                }
          }
          className="mt-12 sm:mt-16 max-w-5xl mx-auto"
        >
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-[#0E1526]/90 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.75)] backdrop-blur-xl">
            {/* Frame Top Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-white/10 bg-white/[0.03] text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="size-2.5 rounded-full bg-white/25 shrink-0" />
                <span className="size-2.5 rounded-full bg-white/25 shrink-0" />
                <span className="size-2.5 rounded-full bg-white/25 shrink-0" />
                <span className="ml-2 font-medium text-slate-300 truncate">
                  Inventry Workspace — Live Stock Overview
                </span>
              </div>
              <div className="flex items-center gap-2 text-emerald-400 font-medium shrink-0">
                <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="hidden xs:inline sm:inline">
                  All Systems Active
                </span>
              </div>
            </div>

            {/* Fulfillment Photography & Live Overlay Pills */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[#0B101D]">
              <Image
                src={warehouseRobotics}
                alt="Automated fulfillment center with organized shelving and inventory movement tracks"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1024px"
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080C16]/75 via-[#080C16]/10 to-transparent pointer-events-none" />

              {/* Desktop Floating Operational Callouts */}
              <div className="hidden sm:flex absolute top-5 left-5 items-center gap-3 rounded-2xl bg-[#0B101E]/88 border border-white/15 px-4 py-3 shadow-xl backdrop-blur-md">
                <div className="size-9 rounded-xl bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center text-emerald-400">
                  <PackageCheckIcon className="size-4" />
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-400">
                    Daily Stock Activity
                  </div>
                  <div className="text-sm font-semibold text-white tabular-nums">
                    184 Dispatches Logged
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex absolute bottom-5 right-5 items-center gap-3 rounded-2xl bg-[#0B101E]/88 border border-white/15 px-4 py-3 shadow-xl backdrop-blur-md">
                <div className="size-9 rounded-xl bg-[#2544E8]/25 border border-[#6F9BFF]/30 flex items-center justify-center text-[#8FB0FF]">
                  <TruckIcon className="size-4" />
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-400">
                    Inbound Restocks
                  </div>
                  <div className="text-sm font-semibold text-white tabular-nums">
                    1,250 Units Received
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Operational Activity Row (visible on < sm so mobile never loses the context) */}
            <div className="grid grid-cols-2 divide-x divide-white/10 border-t border-white/10 bg-[#0D1424] sm:hidden">
              <div className="p-3.5 flex items-center gap-2.5">
                <PackageCheckIcon className="size-4 text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400 truncate">
                    Daily Dispatches
                  </div>
                  <div className="text-xs font-semibold text-white tabular-nums">
                    184 Logged
                  </div>
                </div>
              </div>
              <div className="p-3.5 flex items-center gap-2.5">
                <TruckIcon className="size-4 text-[#8FB0FF] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400 truncate">
                    Inbound Restocks
                  </div>
                  <div className="text-xs font-semibold text-white tabular-nums">
                    1,250 Units
                  </div>
                </div>
              </div>
            </div>

            {/* Responsive 4-Column Operational Metrics Ribbon */}
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 border-t border-white/10 bg-[#0A101E]">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="px-4 py-4 sm:py-5 text-center even:border-l even:border-white/10 md:even:border-l-0"
                >
                  <div
                    className={`font-heading text-xl sm:text-2xl font-bold tracking-tight tabular-nums ${metric.tone}`}
                  >
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs text-slate-400">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Scroll Cue */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <a
            href="#engine"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            <span>Explore live stock simulator</span>
            <ArrowDownIcon className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
