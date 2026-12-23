"use client";

import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import { DitherHalftoneBg } from "./dither-halftone-bg";
import { HeroDashboardDemo } from "./hero-dashboard-demo";
import { SMOOTH_EASE } from "./motion-primitives";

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
  const yVisual = useTransform(smoothScroll, [0, 1], [0, -32]);
  const scaleVisual = useTransform(smoothScroll, [0, 0.75], [0.98, 1.01]);
  const rotateXVisual = useTransform(smoothScroll, [0, 0.45], [4, 0]);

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
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.18,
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
              delay: 0.28,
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
                href="#hero-demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-[#1B2021]/65 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/14 hover:border-white/40"
              >
                <span>Try Live Demo</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Clear, Honest Reassurance Line */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: SMOOTH_EASE }}
            className="mt-5 text-xs sm:text-sm text-slate-300"
          >
            Free to start &middot; No credit card required &middot; Private
            company workspace
          </motion.p>
        </motion.div>

        {/* Scroll-Driven 3D Perspective Showcase Frame */}
        <div
          id="hero-demo"
          className="scroll-mt-28 mt-12 sm:mt-16 max-w-5xl mx-auto [perspective:1400px]"
        >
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
                    Inventry Workspace — Interactive Preview
                  </span>
                </div>
                <div className="flex items-center gap-2 text-emerald-400 font-medium shrink-0">
                  <span className="size-2 rounded-full bg-emerald-400" />
                  <span className="hidden sm:inline">Sample data</span>
                </div>
              </div>

              {/* Single Unified Interactive Dashboard Demo */}
              <HeroDashboardDemo />
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <a
            href="#pillars"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white transition-colors"
          >
            <span>See how Inventry protects your stock</span>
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
