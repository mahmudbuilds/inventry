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
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import warehouseRobotics from "@/assets/warehouse-robotics.jpg";
import { DitherHalftoneBg } from "./dither-halftone-bg";
import { SMOOTH_EASE } from "./motion-primitives";

const HERO_PROOFS = [
  "No double-selling",
  "Full movement log",
  "Low-stock alerts",
];

const HERO_METRICS = [
  { value: "99.9%", label: "Stock accuracy", tone: "text-white" },
  { value: "Instant", label: "Live updates", tone: "text-[#EA638C]" },
  { value: "Zero", label: "Oversold orders", tone: "text-emerald-400" },
  { value: "24/7", label: "Reorder checks", tone: "text-white" },
];

export function MinimalHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  // Layered scroll-driven depth transforms
  const yHeading = useTransform(smoothScroll, [0, 1], [0, 64]);
  const opacityHeading = useTransform(smoothScroll, [0, 0.55], [1, 0.25]);
  const yVisual = useTransform(smoothScroll, [0, 1], [0, -42]);
  const scaleVisual = useTransform(smoothScroll, [0, 0.75], [0.97, 1.015]);
  const rotateXVisual = useTransform(smoothScroll, [0, 0.45], [5.5, 0]);
  const yPhoto = useTransform(smoothScroll, [0, 1], [-14, 24]);
  const yBadgeLeft = useTransform(smoothScroll, [0, 1], [0, -34]);
  const yBadgeRight = useTransform(smoothScroll, [0, 1], [0, 26]);

  return (
    <section
      id="hero-section"
      ref={containerRef}
      className="relative overflow-hidden bg-[#161A1B] text-white pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28"
    >
      {/* Animated WebGL micro-halftone + Bayer dither background */}
      <DitherHalftoneBg variant="hero" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Headline Block with Scroll Drift */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { y: yHeading, opacity: opacityHeading }
          }
          className="max-w-4xl mx-auto text-center will-change-transform"
        >
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[4.75rem] font-semibold tracking-[-0.035em] leading-[1.04] text-white">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={shouldReduceMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.75, ease: SMOOTH_EASE }}
              >
                Never run out of stock.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block text-[#FFD9DA] mt-0.5 sm:mt-1"
                initial={shouldReduceMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.1, ease: SMOOTH_EASE }}
              >
                Never oversell.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 16, filter: "blur(4px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: SMOOTH_EASE,
            }}
            className="mt-6 text-base sm:text-lg lg:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed"
          >
            Every time someone logs a delivery or ships an order, Inventry
            updates your count right away. Your warehouse and sales team always
            look at the same number.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.3,
              ease: SMOOTH_EASE,
            }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto"
          >
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="flex"
            >
              <Link
                href="/signup"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#1B2021] shadow-[0_12px_32px_-8px_rgba(137,2,62,0.45)] transition hover:bg-[#FFD9DA]"
              >
                <span>Create Free Account</span>
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="flex"
            >
              <a
                href="#engine"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-[#1B2021]/65 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/14 hover:border-white/40"
              >
                <span>Try Stock Simulator</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Inline Proof Strip */}
          <motion.ul
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4, ease: SMOOTH_EASE }}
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
        </motion.div>

        {/* Scroll-Driven 3D Perspective Showcase Frame */}
        <div className="mt-12 sm:mt-16 max-w-5xl mx-auto [perspective:1400px]">
          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 36, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.28, ease: SMOOTH_EASE }}
            style={
              shouldReduceMotion
                ? undefined
                : {
                    y: yVisual,
                    scale: scaleVisual,
                    rotateX: rotateXVisual,
                    transformOrigin: "50% 0%",
                  }
            }
            className="will-change-transform"
          >
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-[#23272F]/90 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.75)] backdrop-blur-xl">
              {/* Frame Top Bar */}
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-white/10 bg-white/[0.03] text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="size-2.5 rounded-full bg-white/25 shrink-0" />
                  <span className="size-2.5 rounded-full bg-white/25 shrink-0" />
                  <span className="size-2.5 rounded-full bg-white/25 shrink-0" />
                  <span className="ml-2 font-medium text-slate-300 truncate">
                    Inventry Workspace — Live Stock View
                  </span>
                </div>
                <div className="flex items-center gap-2 text-emerald-400 font-medium shrink-0">
                  <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="hidden xs:inline sm:inline">Live</span>
                </div>
              </div>

              {/* Parallax Fulfillment Image & Floating Activity Badges */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[#1B2021]">
                <motion.div
                  style={
                    shouldReduceMotion ? undefined : { y: yPhoto, scale: 1.07 }
                  }
                  className="relative h-full w-full will-change-transform"
                >
                  <Image
                    src={warehouseRobotics}
                    alt="Modern warehouse shelving and organized inventory workspace"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1024px"
                    className="object-cover object-center"
                    priority
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B2021]/75 via-[#1B2021]/10 to-transparent pointer-events-none" />

                {/* Floating Badge 1 with Independent Scroll Parallax */}
                <motion.div
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, x: -20, y: 8 }
                  }
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.5, ease: SMOOTH_EASE }}
                  style={shouldReduceMotion ? undefined : { y: yBadgeLeft }}
                  className="hidden sm:flex absolute top-5 left-5 items-center gap-3 rounded-2xl bg-[#1B2021]/88 border border-white/15 px-4 py-3 shadow-xl backdrop-blur-md will-change-transform"
                >
                  <div className="size-9 rounded-xl bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center text-emerald-400">
                    <PackageCheckIcon className="size-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-400">
                      Shipped Today
                    </div>
                    <div className="text-sm font-semibold text-white tabular-nums">
                      184 Dispatches
                    </div>
                  </div>
                </motion.div>

                {/* Floating Badge 2 with Counter-Scroll Parallax */}
                <motion.div
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, x: 20, y: 8 }
                  }
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.6, ease: SMOOTH_EASE }}
                  style={shouldReduceMotion ? undefined : { y: yBadgeRight }}
                  className="hidden sm:flex absolute bottom-5 right-5 items-center gap-3 rounded-2xl bg-[#1B2021]/88 border border-white/15 px-4 py-3 shadow-xl backdrop-blur-md will-change-transform"
                >
                  <div className="size-9 rounded-xl bg-[#89023E]/30 border border-[#EA638C]/35 flex items-center justify-center text-[#EA638C]">
                    <TruckIcon className="size-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-400">
                      Received Today
                    </div>
                    <div className="text-sm font-semibold text-white tabular-nums">
                      1,250 Units In
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Mobile Activity Row */}
              <div className="grid grid-cols-2 divide-x divide-white/10 border-t border-white/10 bg-[#242830] sm:hidden">
                <div className="p-3.5 flex items-center gap-2.5">
                  <PackageCheckIcon className="size-4 text-emerald-400 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] text-slate-400 truncate">
                      Shipped Today
                    </div>
                    <div className="text-xs font-semibold text-white tabular-nums">
                      184 Dispatches
                    </div>
                  </div>
                </div>
                <div className="p-3.5 flex items-center gap-2.5">
                  <TruckIcon className="size-4 text-[#EA638C] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] text-slate-400 truncate">
                      Received Today
                    </div>
                    <div className="text-xs font-semibold text-white tabular-nums">
                      1,250 Units In
                    </div>
                  </div>
                </div>
              </div>

              {/* Responsive 4-Column Metrics Ribbon */}
              <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 border-t border-white/10 bg-[#1F232A]">
                {HERO_METRICS.map((metric, idx) => (
                  <motion.div
                    key={metric.label}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: SMOOTH_EASE,
                    }}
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
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue with Gentle Floating Arrow */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <a
            href="#engine"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white transition-colors"
          >
            <span>Try the stock simulator</span>
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
              transition={{
                duration: 2.2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="inline-flex"
            >
              <ArrowDownIcon className="size-3.5" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
