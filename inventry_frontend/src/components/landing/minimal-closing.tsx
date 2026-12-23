"use client";

import { ArrowRightIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.png";
import { DitherHalftoneBg } from "./dither-halftone-bg";

const PRODUCT_LINKS = [
  { href: "#engine", label: "Live Simulator" },
  { href: "#analytics", label: "Analytics" },
  { href: "#pillars", label: "Reliability" },
  { href: "#features", label: "Capabilities" },
  { href: "#workflow", label: "How It Works" },
  { href: "#faq", label: "FAQ" },
];

const WORKSPACE_LINKS = [
  { href: "/signup", label: "Create Account" },
  { href: "/login", label: "Sign In" },
  { href: "/dashboard", label: "Open Dashboard" },
];

export function MinimalClosing() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#161A1B] text-white pt-24 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8">
      {/* Animated Bayer-dithered / halftone moving footer background */}
      <DitherHalftoneBg variant="footer" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Closing CTA Band */}
        <div className="max-w-3xl mx-auto text-center pb-20 sm:pb-24">
          <motion.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.035em] leading-[1.06] text-white"
          >
            Ready for clear, dependable inventory control?
          </motion.h2>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-5 text-base sm:text-lg text-slate-200 max-w-xl mx-auto leading-relaxed"
          >
            Set up your company workspace in minutes, invite your team, and keep
            every product count accurate without spreadsheets or guesswork.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.55,
              delay: 0.16,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto"
          >
            <Link
              href="/signup"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#1B2021] shadow-[0_12px_32px_-8px_rgba(234,99,140,0.40)] transition hover:bg-[#FFD9DA] active:scale-[0.98]"
            >
              <span>Create Free Account</span>
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-[#1B2021]/65 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/14 hover:border-white/40"
            >
              <span>Sign In to Dashboard</span>
            </Link>
          </motion.div>
        </div>

        {/* Structured Multi-Column Footer */}
        <footer className="pt-12 border-t border-white/15">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
            {/* Brand Summary */}
            <div className="lg:col-span-5 space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <div className="flex size-9 items-center justify-center rounded-xl bg-white/10 border border-white/15 p-1.5 backdrop-blur-md">
                  <Image
                    src={logo}
                    alt="Inventry Logo"
                    width={24}
                    height={24}
                    className="h-5 w-5 object-contain"
                  />
                </div>
                <span className="font-heading text-lg font-bold tracking-tight text-white">
                  Inventry
                </span>
              </Link>
              <p className="text-sm text-slate-200 max-w-sm leading-relaxed">
                Real-time inventory tracking, low-stock alerts, supplier
                records, and clear analytics built for modern stores and
                warehouses.
              </p>
            </div>

            {/* Product Navigation */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">
                Product
              </h3>
              <ul className="space-y-2.5 text-sm">
                {PRODUCT_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-200 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Workspace Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">
                Workspace
              </h3>
              <ul className="space-y-2.5 text-sm">
                {WORKSPACE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      prefetch={link.href !== "/dashboard"}
                      className="text-slate-200 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Operational Assurances */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">
                Standards
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-200">
                <li className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  <span>Real-time sync</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-[#EA638C]" />
                  <span>Protected &amp; encrypted</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  <span>Private workspaces</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Status Bar */}
          <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300">
            <p>
              &copy; {new Date().getFullYear()} Inventry Inc. All rights
              reserved.
            </p>
            <div className="flex items-center gap-2 text-emerald-300 font-medium">
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>All workspace services operational</span>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
