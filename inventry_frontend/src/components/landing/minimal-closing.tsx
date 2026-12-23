"use client";

import { ArrowRightIcon } from "lucide-react";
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
import logo from "@/assets/logo.png";
import { SMOOTH_EASE } from "@/components/landing/motion-primitives";
import { DitherHalftoneBg } from "./dither-halftone-bg";

interface MinimalClosingProps {
  user: {
    name?: string;
    email?: string;
    role?: string;
    company?: { name: string };
  } | null;
}

const PRODUCT_LINKS = [
  { href: "#hero-demo", label: "Live Demo" },
  { href: "#pillars", label: "Capabilities" },
  { href: "#analytics", label: "Analytics" },
  { href: "#workflow", label: "How It Works" },
  { href: "#faq", label: "FAQ" },
];

export function MinimalClosing({ user }: MinimalClosingProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  const ctaY = useTransform(smoothScroll, [0, 1], [34, 0]);
  const ctaScale = useTransform(smoothScroll, [0, 1], [0.95, 1]);
  const ctaOpacity = useTransform(smoothScroll, [0, 0.7], [0.5, 1]);

  const workspaceLinks = user
    ? [{ href: "/dashboard", label: "Open Dashboard" }]
    : [
        { href: "/signup", label: "Create Free Account" },
        { href: "/login", label: "Sign In" },
      ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#161A1B] text-white pt-16 pb-8 sm:pt-28 sm:pb-14 px-4 sm:px-6 lg:px-8"
    >
      {/* Animated Bayer-dithered / halftone moving footer background */}
      <DitherHalftoneBg variant="footer" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Closing CTA Band with scroll-driven settle */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { y: ctaY, scale: ctaScale, opacity: ctaOpacity }
          }
          className="max-w-3xl mx-auto text-center pb-12 sm:pb-20 will-change-transform"
        >
          <h2 className="font-heading text-3xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.04em] leading-[1.04] text-white">
            Ready to trust your stock numbers?
          </h2>

          <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-slate-200 max-w-xl mx-auto leading-relaxed">
            Set up your company workspace in a few minutes, invite your staff,
            and leave manual spreadsheets behind.
          </p>

          <div className="mt-7 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <Link
              href={user ? "/dashboard" : "/signup"}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#1B2021] shadow-[0_14px_36px_-10px_rgba(234,99,140,0.45)] transition hover:bg-[#FFD9DA] active:scale-[0.98]"
            >
              <span>{user ? "Open Dashboard" : "Create Free Account"}</span>
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            {!user && (
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-[#1B2021]/65 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/14 hover:border-white/40"
              >
                <span>Sign In</span>
              </Link>
            )}
          </div>

          {!user && (
            <p className="mt-4 text-xs sm:text-sm text-slate-300">
              Free to start &middot; No credit card required
            </p>
          )}
        </motion.div>

        {/* Structured Footer — Compact Wrapped Rows on Mobile, 12-Col on Desktop */}
        <motion.footer
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: SMOOTH_EASE }}
          className="pt-8 sm:pt-12 border-t border-white/15"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 pb-8 sm:pb-12">
            {/* Brand Summary */}
            <div className="lg:col-span-5 space-y-3">
              <Link href="/" className="inline-flex items-center gap-2.5 group">
                <div className="flex size-9 items-center justify-center rounded-xl bg-white/10 border border-white/15 p-1.5 backdrop-blur-md transition-transform group-hover:scale-105">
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
              <p className="text-xs sm:text-sm text-slate-200 max-w-sm leading-relaxed">
                Live stock counts, early reorder alerts, supplier contacts, and
                clear daily charts for stores and warehouses.
              </p>
            </div>

            {/* Product Navigation */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2.5 lg:mb-4">
                Product
              </h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 lg:block lg:space-y-2.5 text-sm">
                {PRODUCT_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-200 hover:text-[#FFD9DA] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Workspace Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2.5 lg:mb-4">
                Account
              </h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 lg:block lg:space-y-2.5 text-sm">
                {workspaceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      prefetch={link.href !== "/dashboard"}
                      className="text-slate-200 hover:text-[#FFD9DA] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Built-In Assurances */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2.5 lg:mb-4">
                Built In
              </h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 lg:block lg:space-y-2.5 text-xs sm:text-sm text-slate-200">
                <li className="inline-flex lg:flex items-center gap-1.5 lg:gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>Oversell protection</span>
                </li>
                <li className="inline-flex lg:flex items-center gap-1.5 lg:gap-2">
                  <span className="size-1.5 rounded-full bg-[#EA638C] shrink-0" />
                  <span>Role permissions</span>
                </li>
                <li className="inline-flex lg:flex items-center gap-1.5 lg:gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>Private workspaces</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar — Honest & Calm (No Hardcoded Fake Status Telemetry) */}
          <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
            <p>
              &copy; {new Date().getFullYear()} Inventry. All rights reserved.
            </p>
            <p className="text-slate-300">
              Private company workspaces &middot; Built for stores &amp;
              warehouses
            </p>
          </div>
        </motion.footer>
      </div>
    </section>
  );
}
