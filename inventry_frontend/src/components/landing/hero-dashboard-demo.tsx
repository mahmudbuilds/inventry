"use client";

import {
  ActivityIcon,
  AlertTriangleIcon,
  ArrowDownLeftIcon,
  ArrowLeftRightIcon,
  ArrowUpRightIcon,
  BoxesIcon,
  CheckCircle2Icon,
  LayersIcon,
  LayoutDashboardIcon,
  PlusIcon,
  TriangleAlertIcon,
  TruckIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import logo from "@/assets/logo.png";
import { SMOOTH_EASE } from "@/components/landing/motion-primitives";

type DemoTab = "overview" | "products" | "low-stock";
type ChartRange = "7d" | "30d";

const FLOW_SERIES: Record<
  ChartRange,
  {
    inTotal: string;
    outTotal: string;
    net: string;
    inPath: string;
    inArea: string;
    outPath: string;
    outArea: string;
  }
> = {
  "7d": {
    inTotal: "+1,240",
    outTotal: "-860",
    net: "+380",
    inPath:
      "M 0 82 C 45 70, 75 44, 120 48 C 165 52, 200 22, 250 30 C 295 36, 330 16, 380 20",
    inArea:
      "M 0 82 C 45 70, 75 44, 120 48 C 165 52, 200 22, 250 30 C 295 36, 330 16, 380 20 L 380 110 L 0 110 Z",
    outPath:
      "M 0 92 C 45 84, 80 72, 120 68 C 165 64, 205 56, 250 52 C 295 48, 335 42, 380 46",
    outArea:
      "M 0 92 C 45 84, 80 72, 120 68 C 165 64, 205 56, 250 52 C 295 48, 335 42, 380 46 L 380 110 L 0 110 Z",
  },
  "30d": {
    inTotal: "+4,890",
    outTotal: "-3,410",
    net: "+1,480",
    inPath:
      "M 0 74 C 45 58, 85 62, 125 36 C 170 14, 215 40, 260 24 C 305 12, 340 28, 380 14",
    inArea:
      "M 0 74 C 45 58, 85 62, 125 36 C 170 14, 215 40, 260 24 C 305 12, 340 28, 380 14 L 380 110 L 0 110 Z",
    outPath:
      "M 0 88 C 45 78, 85 74, 125 60 C 170 46, 215 62, 260 48 C 305 38, 340 50, 380 36",
    outArea:
      "M 0 88 C 45 78, 85 74, 125 60 C 170 46, 215 62, 260 48 C 305 38, 340 50, 380 36 L 380 110 L 0 110 Z",
  },
};

const INITIAL_DEMO_PRODUCTS = [
  {
    sku: "INV-1042",
    name: "Wireless Barcode Scanner",
    category: "Hardware",
    qty: 64,
    reorder: 20,
    supplier: "Kestrel Devices",
  },
  {
    sku: "INV-2088",
    name: "Thermal Shipping Roll (500)",
    category: "Packaging",
    qty: 8,
    reorder: 20,
    supplier: "Apex Packaging",
  },
  {
    sku: "INV-3310",
    name: "Heavy-Duty Pallet Wrap",
    category: "Supplies",
    qty: 192,
    reorder: 35,
    supplier: "Apex Packaging",
  },
  {
    sku: "INV-4190",
    name: "Corrugated Mailer Box (M)",
    category: "Packaging",
    qty: 0,
    reorder: 40,
    supplier: "Northline Paper",
  },
];

const RECENT_ACTIVITY = [
  {
    id: 1,
    type: "IN" as const,
    product: "Thermal Shipping Roll (500)",
    sku: "INV-2088",
    qty: 120,
    user: "Maya",
    time: "2m ago",
  },
  {
    id: 2,
    type: "OUT" as const,
    product: "Wireless Barcode Scanner",
    sku: "INV-1042",
    qty: 14,
    user: "Devon",
    time: "18m ago",
  },
  {
    id: 3,
    type: "OUT" as const,
    product: "Heavy-Duty Pallet Wrap",
    sku: "INV-3310",
    qty: 32,
    user: "Lina",
    time: "41m ago",
  },
];

export function HeroDashboardDemo() {
  const [activeTab, setActiveTab] = useState<DemoTab>("overview");
  const [range, setRange] = useState<ChartRange>("30d");
  const [products, setProducts] = useState(INITIAL_DEMO_PRODUCTS);
  const shouldReduceMotion = useReducedMotion();

  const totalUnits = products.reduce((sum, item) => sum + item.qty, 0) + 24626;
  const lowStockItems = products.filter((item) => item.qty <= item.reorder);
  const flow = FLOW_SERIES[range];

  const restockProduct = (sku: string) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.sku === sku ? { ...item, qty: item.qty + 25 } : item,
      ),
    );
  };

  const navItems: {
    id: DemoTab;
    label: string;
    icon: typeof LayoutDashboardIcon;
    badge?: number;
  }[] = [
    { id: "overview", label: "Dashboard", icon: LayoutDashboardIcon },
    { id: "products", label: "Products", icon: BoxesIcon },
    {
      id: "low-stock",
      label: "Low Stock",
      icon: TriangleAlertIcon,
      badge: lowStockItems.length,
    },
  ];

  return (
    <div className="bg-[#FDF9FA] text-[#1B2021] text-left">
      {/* Mobile Tab Switcher inside Demo (< md) */}
      <div className="flex md:hidden items-center justify-between gap-2 px-3 py-2.5 border-b border-[#EDE1E4] bg-white">
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="size-6 rounded-lg bg-[#1B2021] flex items-center justify-center p-1 shrink-0">
            <Image
              src={logo}
              alt="Inventry"
              width={14}
              height={14}
              className="size-3.5 object-contain"
            />
          </div>
          <span className="hidden xs:inline sm:inline font-heading text-xs font-bold text-[#1B2021]">
            Inventry
          </span>
        </div>

        <div className="flex items-center gap-0.5 rounded-full bg-[#FAF3F5] border border-[#EDE1E4] p-0.5">
          {navItems.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active ? "text-white" : "text-[#4B505E]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="heroDemoMobileTab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#89023E]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split App Shell */}
      <div className="grid grid-cols-1 md:grid-cols-12 min-h-[430px] sm:min-h-[470px]">
        {/* Left Sidebar Preview (Desktop md+) */}
        <aside className="hidden md:flex md:col-span-3 flex-col justify-between border-r border-[#EDE1E4] bg-[#FAF3F5] p-4">
          <div className="space-y-4">
            {/* Workspace Brand */}
            <div className="flex items-center gap-2.5 px-1.5">
              <div className="size-8 rounded-xl bg-[#1B2021] border border-[#30343F] flex items-center justify-center p-1.5 shrink-0">
                <Image
                  src={logo}
                  alt="Inventry"
                  width={18}
                  height={18}
                  className="size-4 object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="font-heading text-xs font-bold text-[#1B2021] leading-tight">
                  Inventry
                </div>
                <div className="text-[10px] text-[#686D7A] truncate">
                  Northgate Supply
                </div>
              </div>
            </div>

            {/* Quick Create Button */}
            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1B2021] to-[#30343F] px-3 py-2 text-[11px] font-semibold text-white shadow-xs transition hover:from-[#89023E] hover:to-[#6E0232] cursor-pointer"
            >
              <PlusIcon className="size-3.5" />
              <span>Quick Create</span>
            </button>

            {/* Interactive Sidebar Links */}
            <div className="space-y-1">
              <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#686D7A]">
                Workspace
              </div>
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`relative w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "text-[#89023E] font-semibold"
                        : "text-[#4B505E] hover:bg-white/60 hover:text-[#1B2021]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="heroDemoSidebarPill"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-xl bg-[#FFF0F2] border border-[#F3C6D4]/70"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2 min-w-0">
                      <item.icon className="size-3.5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {typeof item.badge === "number" && item.badge > 0 && (
                      <span className="relative z-10 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 tabular-nums">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}

              <div className="pt-2 space-y-1 opacity-75">
                <div className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs text-[#686D7A]">
                  <ArrowLeftRightIcon className="size-3.5" />
                  <span>Movements</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs text-[#686D7A]">
                  <TruckIcon className="size-3.5" />
                  <span>Suppliers</span>
                </div>
              </div>
            </div>
          </div>

          {/* Live Sync Footer */}
          <div className="rounded-xl border border-[#EDE1E4] bg-white p-2.5 flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#0D9468] animate-pulse shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-[#1B2021] truncate">
                Workspace live
              </div>
              <div className="text-[10px] text-[#686D7A] truncate">
                Click tabs to explore
              </div>
            </div>
          </div>
        </aside>

        {/* Right Main Content Canvas */}
        <div className="md:col-span-9 p-4 sm:p-5 space-y-4">
          {/* Mini Obsidian Command Banner */}
          <div className="relative overflow-hidden rounded-2xl border border-[#30343F] bg-[#161A1B] px-4 py-3.5 sm:px-5 sm:py-4 text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_120%_at_90%_20%,rgba(137,2,62,0.52),transparent_70%),radial-gradient(40%_90%_at_70%_95%,rgba(234,99,140,0.28),transparent_65%)]"
            />
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium">
                  {lowStockItems.length > 0 ? (
                    <>
                      <span className="size-1.5 rounded-full bg-amber-400" />
                      <span className="text-amber-200">
                        {lowStockItems.length}{" "}
                        {lowStockItems.length === 1
                          ? "item needs"
                          : "items need"}{" "}
                        restock
                      </span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2Icon className="size-3 text-emerald-400" />
                      <span className="text-emerald-200">
                        All stock healthy
                      </span>
                    </>
                  )}
                </div>
                <div className="mt-1.5 font-heading text-base sm:text-lg font-semibold tracking-tight text-white">
                  {activeTab === "overview"
                    ? "Inventory Overview"
                    : activeTab === "products"
                      ? "Product Catalog"
                      : "Low-Stock Queue"}
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setActiveTab("overview")}
                  className={`rounded-full px-2.5 py-1 border transition cursor-pointer ${
                    activeTab === "overview"
                      ? "bg-white text-[#1B2021] border-white font-semibold"
                      : "bg-white/10 text-slate-200 border-white/15 hover:bg-white/20"
                  }`}
                >
                  Overview
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("products")}
                  className={`rounded-full px-2.5 py-1 border transition cursor-pointer ${
                    activeTab === "products"
                      ? "bg-white text-[#1B2021] border-white font-semibold"
                      : "bg-white/10 text-slate-200 border-white/15 hover:bg-white/20"
                  }`}
                >
                  Catalog
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("low-stock")}
                  className={`rounded-full px-2.5 py-1 border transition cursor-pointer ${
                    activeTab === "low-stock"
                      ? "bg-amber-400 text-[#1B2021] border-amber-400 font-semibold"
                      : "bg-amber-500/20 text-amber-100 border-amber-400/40 hover:bg-amber-400/30"
                  }`}
                >
                  Low Stock ({lowStockItems.length})
                </button>
              </div>
            </div>
          </div>

          {/* Interactive View Switch */}
          <AnimatePresence mode="wait">
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                className="space-y-4"
              >
                {/* 4 KPI Mini Cards matching actual SectionCards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                  <div className="relative overflow-hidden rounded-xl border border-[#EDE1E4] bg-white p-3">
                    <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#89023E] to-[#EA638C]" />
                    <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#686D7A]">
                      <span>Products</span>
                      <BoxesIcon className="size-3.5 text-[#89023E]" />
                    </div>
                    <div className="mt-2 font-heading text-xl font-semibold tracking-tight text-[#1B2021] tabular-nums">
                      1,428
                    </div>
                    <div className="mt-1 text-[10px] text-[#0D9468] font-medium">
                      +12% this month
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-[#EDE1E4] bg-white p-3">
                    <span className="absolute inset-x-0 top-0 h-[2px] bg-[#0D9468]" />
                    <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#686D7A]">
                      <span>Stock Units</span>
                      <LayersIcon className="size-3.5 text-[#0D9468]" />
                    </div>
                    <div className="mt-2 font-heading text-xl font-semibold tracking-tight text-[#1B2021] tabular-nums">
                      {totalUnits.toLocaleString()}
                    </div>
                    <div className="mt-1 text-[10px] text-[#686D7A]">
                      +1,250 received
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab("low-stock")}
                    className={`relative overflow-hidden rounded-xl border p-3 text-left transition cursor-pointer ${
                      lowStockItems.length > 0
                        ? "border-amber-300 bg-amber-50/40 hover:border-amber-400"
                        : "border-[#EDE1E4] bg-white"
                    }`}
                  >
                    <span
                      className={`absolute inset-x-0 top-0 h-[2px] ${
                        lowStockItems.length > 0
                          ? "bg-amber-500"
                          : "bg-[#0D9468]"
                      }`}
                    />
                    <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#686D7A]">
                      <span>Low Stock</span>
                      <AlertTriangleIcon
                        className={`size-3.5 ${
                          lowStockItems.length > 0
                            ? "text-amber-600"
                            : "text-[#0D9468]"
                        }`}
                      />
                    </div>
                    <div className="mt-2 font-heading text-xl font-semibold tracking-tight text-[#1B2021] tabular-nums">
                      {lowStockItems.length}
                    </div>
                    <div className="mt-1 text-[10px] text-amber-700 font-medium">
                      {lowStockItems.length > 0
                        ? "Tap to restock →"
                        : "All levels safe"}
                    </div>
                  </button>

                  {/* Signature Dark Obsidian Turnover Card */}
                  <div className="relative overflow-hidden rounded-xl border border-[#30343F] bg-[#1B2021] p-3 text-white">
                    <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                      <span>Turnover</span>
                      <ActivityIcon className="size-3.5 text-[#EA638C]" />
                    </div>
                    <div className="mt-2 font-heading text-xl font-semibold tracking-tight text-white tabular-nums">
                      4.20x
                    </div>
                    <div className="mt-1 text-[10px] text-[#FFD9DA]">
                      Healthy pace
                    </div>
                  </div>
                </div>

                {/* Stock Flow Chart + Recent Activity Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                  {/* Interactive Dual-Curve Stock Flow Card */}
                  <div className="lg:col-span-7 rounded-2xl border border-[#EDE1E4] bg-white p-3.5 sm:p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div>
                        <div className="font-heading text-xs sm:text-sm font-semibold text-[#1B2021]">
                          Stock Flow Activity
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-[10px] font-semibold tabular-nums">
                          <span className="text-[#0D9468]">
                            {flow.inTotal} In
                          </span>
                          <span className="text-[#89023E]">
                            {flow.outTotal} Out
                          </span>
                          <span className="text-[#686D7A]">Net {flow.net}</span>
                        </div>
                      </div>

                      <div className="inline-flex rounded-full bg-[#FAF3F5] border border-[#EDE1E4] p-0.5 text-[10px] font-semibold">
                        {(["7d", "30d"] as const).map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => setRange(r)}
                            className={`rounded-full px-2.5 py-0.5 transition cursor-pointer ${
                              range === r
                                ? "bg-[#1B2021] text-white"
                                : "text-[#4B505E]"
                            }`}
                          >
                            {r.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>

                    <svg
                      viewBox="0 0 380 112"
                      className="w-full h-[108px] overflow-visible"
                      role="img"
                      aria-label="Stock flow chart comparing incoming deliveries and outgoing dispatches"
                    >
                      <defs>
                        <linearGradient
                          id="heroDemoIn"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#0D9468"
                            stopOpacity="0.28"
                          />
                          <stop
                            offset="100%"
                            stopColor="#0D9468"
                            stopOpacity="0.01"
                          />
                        </linearGradient>
                        <linearGradient
                          id="heroDemoOut"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#EA638C"
                            stopOpacity="0.28"
                          />
                          <stop
                            offset="100%"
                            stopColor="#89023E"
                            stopOpacity="0.01"
                          />
                        </linearGradient>
                      </defs>
                      <line
                        x1="0"
                        y1="30"
                        x2="380"
                        y2="30"
                        stroke="#F2E7EA"
                        strokeDasharray="3 3"
                      />
                      <line
                        x1="0"
                        y1="68"
                        x2="380"
                        y2="68"
                        stroke="#F2E7EA"
                        strokeDasharray="3 3"
                      />
                      <motion.path
                        d={flow.inArea}
                        fill="url(#heroDemoIn)"
                        animate={{ d: flow.inArea }}
                        transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                      />
                      <motion.path
                        d={flow.inPath}
                        fill="none"
                        stroke="#0D9468"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        animate={{ d: flow.inPath }}
                        transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                      />
                      <motion.path
                        d={flow.outArea}
                        fill="url(#heroDemoOut)"
                        animate={{ d: flow.outArea }}
                        transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                      />
                      <motion.path
                        d={flow.outPath}
                        fill="none"
                        stroke="#89023E"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        animate={{ d: flow.outPath }}
                        transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                      />
                    </svg>
                  </div>

                  {/* Mini Recent Activity Feed */}
                  <div className="lg:col-span-5 rounded-2xl border border-[#EDE1E4] bg-white p-3.5 sm:p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="font-heading text-xs sm:text-sm font-semibold text-[#1B2021]">
                        Recent Activity
                      </span>
                      <span className="text-[10px] font-medium text-[#0D9468]">
                        Live
                      </span>
                    </div>

                    <div className="divide-y divide-[#F2E7EA]">
                      {RECENT_ACTIVITY.map((entry) => {
                        const isIn = entry.type === "IN";
                        return (
                          <div
                            key={entry.id}
                            className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-2"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className={`size-6 rounded-lg flex items-center justify-center shrink-0 ${
                                  isIn
                                    ? "bg-emerald-50 text-[#0D9468]"
                                    : "bg-[#FFF0F2] text-[#89023E]"
                                }`}
                              >
                                {isIn ? (
                                  <ArrowDownLeftIcon className="size-3.5" />
                                ) : (
                                  <ArrowUpRightIcon className="size-3.5" />
                                )}
                              </span>
                              <div className="min-w-0">
                                <div className="text-[11px] font-medium text-[#1B2021] truncate">
                                  {entry.product}
                                </div>
                                <div className="text-[10px] text-[#686D7A] truncate">
                                  {entry.user} &middot; {entry.time}
                                </div>
                              </div>
                            </div>
                            <span
                              className={`font-mono text-[11px] font-semibold tabular-nums shrink-0 ${
                                isIn ? "text-[#0D9468]" : "text-[#89023E]"
                              }`}
                            >
                              {isIn ? `+${entry.qty}` : `-${entry.qty}`}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "products" && (
              <motion.div
                key="products"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                className="rounded-2xl border border-[#EDE1E4] bg-white overflow-hidden"
              >
                <div className="grid grid-cols-12 gap-2 px-4 py-2.5 bg-[#FAF3F5] border-b border-[#EDE1E4] text-[10px] font-semibold uppercase tracking-wider text-[#686D7A]">
                  <span className="col-span-6 sm:col-span-5">Product</span>
                  <span className="hidden sm:block sm:col-span-3">
                    Supplier
                  </span>
                  <span className="col-span-3 sm:col-span-2 text-right">
                    On Hand
                  </span>
                  <span className="col-span-3 sm:col-span-2 text-right">
                    Action
                  </span>
                </div>
                <div className="divide-y divide-[#F2E7EA]">
                  {products.map((item) => {
                    const isOut = item.qty === 0;
                    const isLow = item.qty > 0 && item.qty <= item.reorder;
                    return (
                      <div
                        key={item.sku}
                        className="grid grid-cols-12 gap-2 items-center px-4 py-3 text-xs"
                      >
                        <div className="col-span-6 sm:col-span-5 min-w-0">
                          <div className="font-medium text-[#1B2021] truncate">
                            {item.name}
                          </div>
                          <div className="font-mono text-[10px] text-[#686D7A]">
                            {item.sku} &middot; {item.category}
                          </div>
                        </div>
                        <span className="hidden sm:block sm:col-span-3 text-[#4B505E] truncate">
                          {item.supplier}
                        </span>
                        <div className="col-span-3 sm:col-span-2 text-right">
                          <span className="font-mono font-semibold tabular-nums text-[#1B2021]">
                            {item.qty}
                          </span>
                          <span
                            className={`ml-1.5 hidden xl:inline-block rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${
                              isOut
                                ? "bg-rose-50 text-rose-700"
                                : isLow
                                  ? "bg-amber-50 text-amber-800"
                                  : "bg-emerald-50 text-[#0D9468]"
                            }`}
                          >
                            {isOut ? "Out" : isLow ? "Low" : "OK"}
                          </span>
                        </div>
                        <div className="col-span-3 sm:col-span-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => restockProduct(item.sku)}
                            className="rounded-full bg-[#FAF3F5] border border-[#EDE1E4] px-2.5 py-1 text-[10px] font-semibold text-[#89023E] transition hover:bg-[#89023E] hover:text-white hover:border-[#89023E] cursor-pointer"
                          >
                            +25 In
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === "low-stock" && (
              <motion.div
                key="low-stock"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                className="rounded-2xl border border-[#EDE1E4] bg-white overflow-hidden"
              >
                {lowStockItems.length === 0 ? (
                  <div className="py-12 px-4 text-center">
                    <div className="mx-auto size-10 rounded-full bg-emerald-50 text-[#0D9468] flex items-center justify-center mb-2.5">
                      <CheckCircle2Icon className="size-5" />
                    </div>
                    <div className="font-heading text-sm font-semibold text-[#1B2021]">
                      Every item is above its reorder level
                    </div>
                    <p className="mt-1 text-xs text-[#686D7A]">
                      You restocked the demo queue. Switch back to Overview to
                      see updated totals.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-[#F2E7EA]">
                    {lowStockItems.map((item) => (
                      <div
                        key={item.sku}
                        className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-xs sm:text-sm text-[#1B2021] truncate">
                              {item.name}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold shrink-0 ${
                                item.qty === 0
                                  ? "bg-rose-50 text-rose-700"
                                  : "bg-amber-50 text-amber-800"
                              }`}
                            >
                              {item.qty === 0 ? "Out of Stock" : "Low Stock"}
                            </span>
                          </div>
                          <div className="mt-0.5 text-[11px] text-[#686D7A]">
                            {item.sku} &middot; {item.qty} left (reorder at{" "}
                            {item.reorder}) &middot; {item.supplier}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => restockProduct(item.sku)}
                          className="shrink-0 rounded-full bg-[#1B2021] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#89023E] cursor-pointer"
                        >
                          Receive +25 Units
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
