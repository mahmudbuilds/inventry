"use client";

import {
  ArrowLeftRightIcon,
  BoxesIcon,
  LayoutDashboardIcon,
  MenuIcon,
  PlusIcon,
  TagsIcon,
  TruckIcon,
  XIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  SMOOTH_EASE,
  SMOOTH_SPRING,
} from "@/components/landing/motion-primitives";
import { useSidebar } from "@/components/ui/sidebar";
import { useQuickCreate } from "@/context/quick-create-context";
import { useUserRole } from "@/context/user-role-context";

const QUICK_CREATE_OPTIONS = [
  {
    type: "movement" as const,
    label: "Record Movement",
    sub: "Log Stock In or Stock Out",
    icon: ArrowLeftRightIcon,
    accent:
      "bg-emerald-50 text-[#0D9468] dark:bg-emerald-950/60 dark:text-emerald-400",
  },
  {
    type: "product" as const,
    label: "Add Product",
    sub: "Create a new SKU",
    icon: BoxesIcon,
    accent: "bg-[#FFF0F2] text-[#89023E] dark:bg-primary/20 dark:text-primary",
  },
  {
    type: "supplier" as const,
    label: "Add Supplier",
    sub: "Save vendor contact",
    icon: TruckIcon,
    accent: "bg-[#FFF0F2] text-[#89023E] dark:bg-primary/20 dark:text-primary",
  },
  {
    type: "category" as const,
    label: "Add Category",
    sub: "Group similar items",
    icon: TagsIcon,
    accent: "bg-[#FFF0F2] text-[#89023E] dark:bg-primary/20 dark:text-primary",
  },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const { open } = useQuickCreate();
  const { canManageInventory } = useUserRole();
  const shouldReduceMotion = useReducedMotion();
  const [quickOpen, setQuickOpen] = useState(false);

  const isMoreActive =
    pathname.startsWith("/analytics") ||
    pathname.startsWith("/categories") ||
    pathname.startsWith("/suppliers") ||
    pathname.startsWith("/users");

  const handleQuickAction = (
    type: "product" | "movement" | "supplier" | "category",
  ) => {
    setQuickOpen(false);
    open(type);
  };

  return (
    <div className="md:hidden">
      {/* Backdrop + Floating Glass Quick Create Sheet */}
      <AnimatePresence>
        {quickOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close quick create menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              onClick={() => setQuickOpen(false)}
              className="fixed inset-0 z-40 bg-[#1B2021]/40"
            />
            <motion.div
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 10, scale: 0.97 }
              }
              transition={{ duration: 0.18, ease: SMOOTH_EASE }}
              className="fixed bottom-[86px] inset-x-3 z-50 rounded-3xl border border-white/60 dark:border-white/12 bg-white/95 dark:bg-[#1B2021]/95 p-3 shadow-[0_24px_60px_-16px_rgba(27,32,33,0.35)] backdrop-blur-md"
            >
              <div className="px-2 pb-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  Quick Create
                </span>
                <button
                  type="button"
                  onClick={() => setQuickOpen(false)}
                  className="size-6 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground"
                  aria-label="Close"
                >
                  <XIcon className="size-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {QUICK_CREATE_OPTIONS.map((opt) => (
                  <button
                    key={opt.type}
                    type="button"
                    onClick={() => handleQuickAction(opt.type)}
                    className="flex items-center gap-2.5 rounded-2xl border border-border/70 bg-card/90 p-3 text-left transition-[transform,border-color] duration-150 active:scale-[0.98] hover:border-[#89023E]/40"
                  >
                    <span
                      className={`size-9 rounded-xl flex items-center justify-center shrink-0 ${opt.accent}`}
                    >
                      <opt.icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-foreground leading-tight truncate">
                        {opt.label}
                      </div>
                      <div className="text-[10px] text-muted-foreground truncate mt-0.5">
                        {opt.sub}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Glass Bottom Dock */}
      <nav
        aria-label="Mobile dashboard navigation"
        className="fixed bottom-3 inset-x-3 z-40 pb-[env(safe-area-inset-bottom)] pointer-events-none"
      >
        <div
          className={`pointer-events-auto mx-auto max-w-md rounded-[24px] border border-white/70 dark:border-white/12 bg-white/90 dark:bg-[#1B2021]/92 px-2 py-1.5 backdrop-blur-md shadow-[0_18px_48px_-12px_rgba(27,32,33,0.30),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[0_18px_48px_-12px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] grid items-center ${
            canManageInventory ? "grid-cols-5" : "grid-cols-4"
          }`}
        >
          {/* 1. Home */}
          <NavDockLink
            href="/dashboard"
            label="Home"
            icon={LayoutDashboardIcon}
            active={pathname === "/dashboard"}
            onSelect={() => setQuickOpen(false)}
          />

          {/* 2. Products */}
          <NavDockLink
            href="/products"
            label="Products"
            icon={BoxesIcon}
            active={pathname.startsWith("/products")}
            onSelect={() => setQuickOpen(false)}
          />

          {/* 3. Center Glassy Quick Create Orb */}
          {canManageInventory && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setQuickOpen((prev) => !prev)}
                aria-label="Quick create"
                aria-expanded={quickOpen}
                className="flex size-12 -my-1 items-center justify-center rounded-2xl bg-gradient-to-br from-[#89023E] to-[#EA638C] text-white shadow-[0_10px_24px_-6px_rgba(137,2,62,0.65)] ring-2 ring-white/80 dark:ring-[#1B2021] transition-[transform,filter] duration-150 hover:brightness-105 active:scale-[0.93] cursor-pointer"
              >
                <span
                  className={`inline-flex transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    quickOpen ? "rotate-45" : "rotate-0"
                  }`}
                >
                  <PlusIcon className="size-5 stroke-[2.4]" />
                </span>
              </button>
            </div>
          )}

          {/* 4. Movements */}
          <NavDockLink
            href="/movements"
            label="Stock"
            icon={ArrowLeftRightIcon}
            active={pathname.startsWith("/movements")}
            onSelect={() => setQuickOpen(false)}
          />

          {/* 5. More / Drawer Trigger */}
          <button
            type="button"
            onClick={() => {
              setQuickOpen(false);
              setOpenMobile(true);
            }}
            className={`relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 px-1 transition-colors duration-150 cursor-pointer ${
              isMoreActive
                ? "text-[#89023E] dark:text-[#EA638C]"
                : "text-[#4B505E] dark:text-slate-300"
            }`}
          >
            {isMoreActive && (
              <motion.span
                layoutId="mobileDockActive"
                transition={{ type: "spring", ...SMOOTH_SPRING }}
                className="absolute inset-x-1 inset-y-0.5 rounded-2xl bg-[#FFF0F2]/90 dark:bg-primary/20"
              />
            )}
            <MenuIcon className="relative z-10 size-5" />
            <span className="relative z-10 text-[10px] font-semibold tracking-tight">
              More
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}

function NavDockLink({
  href,
  label,
  icon: Icon,
  active,
  onSelect,
}: {
  href: string;
  label: string;
  icon: typeof LayoutDashboardIcon;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onSelect}
      className={`relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 px-1 transition-colors duration-150 ${
        active
          ? "text-[#89023E] dark:text-[#EA638C]"
          : "text-[#4B505E] dark:text-slate-300"
      }`}
    >
      {active && (
        <motion.span
          layoutId="mobileDockActive"
          transition={{ type: "spring", ...SMOOTH_SPRING }}
          className="absolute inset-x-1 inset-y-0.5 rounded-2xl bg-[#FFF0F2]/90 dark:bg-primary/20"
        />
      )}
      <Icon className="relative z-10 size-5" />
      <span className="relative z-10 text-[10px] font-semibold tracking-tight">
        {label}
      </span>
    </Link>
  );
}
