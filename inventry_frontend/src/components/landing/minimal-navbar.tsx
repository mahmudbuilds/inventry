"use client";

import { ArrowRightIcon, MenuIcon, XIcon } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";

interface MinimalNavbarProps {
  user: {
    name?: string;
    email?: string;
    role?: string;
    company?: { name: string };
  } | null;
}

const NAV_LINKS = [
  { href: "#engine", id: "engine", label: "Simulator" },
  { href: "#analytics", id: "analytics", label: "Analytics" },
  { href: "#pillars", id: "pillars", label: "Reliability" },
  { href: "#features", id: "features", label: "Features" },
  { href: "#workflow", id: "workflow", label: "How It Works" },
  { href: "#faq", id: "faq", label: "FAQ" },
];

export function MinimalNavbar({ user }: MinimalNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [surface, setSurface] = useState<"top" | "hero-scrolled" | "light">(
    "top",
  );
  const [activeSection, setActiveSection] = useState<string>("");
  const shouldReduceMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const heroEl = document.getElementById("hero-section");
    const heroBottom = heroEl ? heroEl.offsetHeight - 72 : 680;

    if (latest <= 24) {
      setSurface("top");
    } else if (latest < heroBottom) {
      setSurface("hero-scrolled");
    } else {
      setSurface("light");
    }
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id),
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    for (const section of sections) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  const isLight = surface === "light";
  const isFloating = surface !== "top";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-3 sm:px-6 transition-all duration-300">
      {/* Subtle scroll reading progress hairline across viewport top */}
      {!shouldReduceMotion && (
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#89023E] via-[#EA638C] to-[#FFD9DA] z-50"
        />
      )}

      <div
        className={`pointer-events-auto mx-auto transition-all duration-300 ${
          isFloating
            ? isLight
              ? "mt-3 max-w-6xl rounded-2xl bg-[#FDF9FA]/90 backdrop-blur-xl border border-[#EDE1E4] shadow-[0_12px_36px_-16px_rgba(27,32,33,0.16)] px-4 sm:px-5 py-2.5"
              : "mt-3 max-w-6xl rounded-2xl bg-[#1B2021]/82 backdrop-blur-xl border border-white/12 shadow-[0_16px_44px_-16px_rgba(0,0,0,0.45)] px-4 sm:px-5 py-2.5"
            : "max-w-7xl px-1 sm:px-2 py-4 sm:py-5"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand lockup */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div
              className={`flex size-9 items-center justify-center rounded-xl border p-1.5 transition-all duration-200 group-hover:scale-105 ${
                isLight
                  ? "bg-white border-[#EDE1E4] shadow-2xs"
                  : "bg-white/10 border-white/15 backdrop-blur-md"
              }`}
            >
              <Image
                src={logo}
                alt="Inventry Logo"
                width={24}
                height={24}
                className="h-5 w-5 object-contain"
              />
            </div>
            <span
              className={`font-heading text-lg font-bold tracking-tight transition-colors ${
                isLight ? "text-[#1B2021]" : "text-white"
              }`}
            >
              Inventry
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-1 text-[13px] font-medium"
          >
            {NAV_LINKS.map((item) => {
              const isActive = isLight && activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 transition-colors ${
                    isLight
                      ? isActive
                        ? "text-[#89023E] font-semibold"
                        : "text-[#4B505E] hover:text-[#1B2021]"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#FFF0F2] border border-[#F3C6D4]/70"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-2.5">
            {user ? (
              <div className="flex items-center gap-3">
                <span
                  className={`text-xs font-medium max-w-[140px] truncate ${
                    isLight ? "text-[#4B505E]" : "text-slate-300"
                  }`}
                >
                  {user.name}
                </span>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#89023E] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#6E0232] active:scale-[0.98]"
                >
                  <span>Open Dashboard</span>
                  <ArrowRightIcon className="size-3.5" />
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    isLight
                      ? "text-[#30343F] hover:bg-black/5 hover:text-[#1B2021]"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition active:scale-[0.98] ${
                    isLight
                      ? "bg-[#1B2021] text-white hover:bg-[#89023E]"
                      : "bg-white text-[#1B2021] hover:bg-[#FFD9DA]"
                  }`}
                >
                  <span>Get Started</span>
                  <ArrowRightIcon className="size-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="flex lg:hidden items-center gap-2">
            {!user && (
              <Link
                href="/signup"
                className={`md:hidden inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  isLight
                    ? "bg-[#1B2021] text-white"
                    : "bg-white text-[#1B2021]"
                }`}
              >
                Sign Up
              </Link>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`inline-flex size-10 items-center justify-center rounded-xl border transition-colors ${
                isLight
                  ? "border-[#EDE1E4] bg-white text-[#1B2021] hover:bg-black/5"
                  : "border-white/15 bg-white/10 text-white hover:bg-white/15"
              }`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <XIcon className="size-5" />
              ) : (
                <MenuIcon className="size-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-auto lg:hidden mt-2.5 mx-auto max-w-6xl rounded-2xl border p-5 shadow-2xl backdrop-blur-2xl ${
              isLight
                ? "border-[#EDE1E4] bg-white/98 text-[#1B2021]"
                : "border-white/15 bg-[#1B2021]/96 text-white"
            }`}
          >
            <nav className="grid grid-cols-2 gap-1.5" aria-label="Mobile">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isLight
                      ? "text-[#30343F] hover:bg-[#FDF9FA] hover:text-[#1B2021]"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div
              className={`mt-4 pt-4 border-t flex flex-col sm:flex-row gap-2.5 ${
                isLight ? "border-[#EDE1E4]" : "border-white/10"
              }`}
            >
              {user ? (
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#89023E] py-2.5 text-sm font-semibold text-white"
                >
                  <span>Open Dashboard</span>
                  <ArrowRightIcon className="size-4" />
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className={`flex flex-1 items-center justify-center rounded-full border py-2.5 text-sm font-semibold transition-colors ${
                      isLight
                        ? "border-[#EDE1E4] text-[#1B2021] hover:bg-[#FDF9FA]"
                        : "border-white/20 text-white hover:bg-white/10"
                    }`}
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMobileOpen(false)}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-sm font-semibold transition-colors ${
                      isLight
                        ? "bg-[#1B2021] text-white hover:bg-[#89023E]"
                        : "bg-white text-[#1B2021] hover:bg-[#FFD9DA]"
                    }`}
                  >
                    <span>Create Account</span>
                    <ArrowRightIcon className="size-4" />
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
