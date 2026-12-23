"use client";

import {
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  CheckCircle2Icon,
  ShieldAlertIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import {
  ScrollParallaxFrame,
  ScrollReveal,
  SMOOTH_EASE,
} from "./motion-primitives";

interface Transaction {
  id: string;
  sku: string;
  name: string;
  change: number;
  type: "IN" | "OUT";
  time: string;
}

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "tx-1",
    sku: "SKU-9021",
    name: "Industrial Sensor Hub",
    change: 48,
    type: "IN",
    time: "Just now",
  },
  {
    id: "tx-2",
    sku: "SKU-4820",
    name: "Optic Cable Harness",
    change: -12,
    type: "OUT",
    time: "1 min ago",
  },
  {
    id: "tx-3",
    sku: "SKU-3199",
    name: "Thermal Interface Pad",
    change: 120,
    type: "IN",
    time: "4 mins ago",
  },
];

const INTAKE_ITEMS = [
  "Modular Servo Unit",
  "Barcode Scanner Dock",
  "Aluminum Packing Rail",
  "Heavy-Duty Label Roll",
];

const DISPATCH_ITEMS = [
  "Precision Stepper Motor",
  "Industrial Sensor Hub",
  "Optic Cable Harness",
  "Thermal Interface Pad",
];

export function ScrollCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [stockTotal, setStockTotal] = useState(142);
  const [transactions, setTransactions] =
    useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [pulse, setPulse] = useState<"in" | "out" | null>(null);
  const [guardNotice, setGuardNotice] = useState<string | null>(null);
  const [counter, setCounter] = useState(0);

  const triggerPulse = (kind: "in" | "out") => {
    setPulse(kind);
    window.setTimeout(() => setPulse(null), 650);
  };

  const handleSimulateIntake = () => {
    setGuardNotice(null);
    const nextIdx = counter + 1;
    setCounter(nextIdx);
    const newTx: Transaction = {
      id: `tx-${Date.now()}-${nextIdx}`,
      sku: `SKU-${4100 + ((nextIdx * 137) % 5800)}`,
      name: INTAKE_ITEMS[nextIdx % INTAKE_ITEMS.length],
      change: 32,
      type: "IN",
      time: "Just now",
    };
    setStockTotal((prev) => prev + 32);
    setTransactions((prev) => [newTx, ...prev.slice(0, 3)]);
    triggerPulse("in");
  };

  const handleSimulateDispatch = () => {
    if (stockTotal < 16) {
      setGuardNotice(
        `Stopped this dispatch of 16 units because only ${stockTotal} are left on the shelf.`,
      );
      return;
    }
    setGuardNotice(null);
    const nextIdx = counter + 1;
    setCounter(nextIdx);
    const newTx: Transaction = {
      id: `tx-${Date.now()}-${nextIdx}`,
      sku: `SKU-${2200 + ((nextIdx * 193) % 6900)}`,
      name: DISPATCH_ITEMS[nextIdx % DISPATCH_ITEMS.length],
      change: -16,
      type: "OUT",
      time: "Just now",
    };
    setStockTotal((prev) => prev - 16);
    setTransactions((prev) => [newTx, ...prev.slice(0, 3)]);
    triggerPulse("out");
  };

  const handleTestOversell = () => {
    const requested = stockTotal + 50;
    setGuardNotice(
      `Blocked an order for ${requested.toLocaleString()} units because only ${stockTotal.toLocaleString()} are on hand.`,
    );
  };

  return (
    <section
      id="engine"
      ref={containerRef}
      className="relative py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#FDF9FA]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <ScrollReveal className="max-w-2xl mb-10 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#1B2021] leading-[1.08]">
            Try the stock counter yourself
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4B505E] leading-relaxed">
            Receive a shipment or dispatch an order below. If you ask for more
            units than you have, Inventry stops the order before stock can drop
            below zero.
          </p>
        </ScrollReveal>

        {/* Scroll-Driven Simulator Frame */}
        <ScrollParallaxFrame>
          <div className="rounded-2xl sm:rounded-3xl border border-[#EDE1E4] bg-white shadow-[0_18px_48px_-24px_rgba(27,32,33,0.12)] overflow-hidden">
            {/* Status Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-4 border-b border-[#EDE1E4] bg-[#FAF3F5] text-xs">
              <div className="flex items-center gap-2.5">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-semibold text-[#1B2021]">
                  Live Stock Simulator
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#FFF0F2] text-[#89023E] px-3 py-1 font-medium">
                  Instant Sync
                </span>
                <span className="rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 font-medium">
                  Oversell Guard On
                </span>
              </div>
            </div>

            {/* Two-Column Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#EDE1E4]">
              {/* Left: Counter & Action Controls */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#686D7A]">
                    Units on Hand
                  </div>
                  <div className="mt-3 flex flex-wrap items-baseline gap-3">
                    <motion.span
                      key={stockTotal}
                      initial={
                        shouldReduceMotion
                          ? false
                          : {
                              y: pulse === "in" ? 8 : -8,
                              scale: 0.94,
                              opacity: 0.65,
                            }
                      }
                      animate={{ y: 0, scale: 1, opacity: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 22,
                      }}
                      className={`font-heading text-5xl sm:text-6xl font-bold tracking-tight tabular-nums transition-colors duration-300 ${
                        pulse === "in"
                          ? "text-[#0D9468]"
                          : pulse === "out"
                            ? "text-[#89023E]"
                            : "text-[#1B2021]"
                      }`}
                    >
                      {stockTotal.toLocaleString()}
                    </motion.span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                      <CheckCircle2Icon className="size-3.5" />
                      Checked
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[#4B505E] leading-relaxed">
                    Use the buttons below to add incoming deliveries, ship
                    orders, or try ordering more than what is in stock.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <motion.button
                      type="button"
                      whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
                      whileTap={
                        shouldReduceMotion ? undefined : { scale: 0.97 }
                      }
                      onClick={handleSimulateIntake}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B2021] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#0D9468] cursor-pointer"
                    >
                      <ArrowDownLeftIcon className="size-4" />
                      <span>Receive +32</span>
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
                      whileTap={
                        shouldReduceMotion ? undefined : { scale: 0.97 }
                      }
                      onClick={handleSimulateDispatch}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFCFD4] bg-white px-4 py-3 text-xs font-semibold text-[#1B2021] transition-colors hover:border-[#89023E] hover:text-[#89023E] cursor-pointer"
                    >
                      <ArrowUpRightIcon className="size-4" />
                      <span>Dispatch -16</span>
                    </motion.button>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                    onClick={handleTestOversell}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#D8C6CC] bg-[#FAF3F5] px-4 py-2.5 text-xs font-medium text-[#4B505E] transition-colors hover:border-amber-500/60 hover:text-amber-800 hover:bg-amber-50/60 cursor-pointer"
                  >
                    <ShieldAlertIcon className="size-3.5 text-amber-600" />
                    <span>
                      Try requesting {(stockTotal + 50).toLocaleString()} units
                    </span>
                  </motion.button>

                  <AnimatePresence>
                    {guardNotice && (
                      <motion.div
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 8, scale: 0.98 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4, scale: 0.98 }}
                        transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                        className="rounded-xl bg-amber-50 border border-amber-200/80 px-3.5 py-2.5 text-xs text-amber-900 leading-snug"
                      >
                        {guardNotice}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Right: Live Activity Feed */}
              <div className="lg:col-span-7 p-6 sm:p-8 bg-[#FCF7F8]">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#EDE1E4]">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#4B505E]">
                    Recent Activity
                  </span>
                  <span className="text-xs text-[#767B88]">
                    Updates as you click
                  </span>
                </div>

                <div className="divide-y divide-[#F2E7EA]">
                  <AnimatePresence initial={false} mode="popLayout">
                    {transactions.map((tx) => (
                      <motion.div
                        key={tx.id}
                        layout
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, y: -14, scale: 0.98 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.96 }}
                        transition={{
                          duration: 0.32,
                          ease: SMOOTH_EASE,
                        }}
                        className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`inline-flex size-8 shrink-0 items-center justify-center rounded-lg ${
                              tx.type === "IN"
                                ? "bg-emerald-50 text-[#0D9468]"
                                : "bg-[#FFF0F2] text-[#89023E]"
                            }`}
                          >
                            {tx.type === "IN" ? (
                              <ArrowDownLeftIcon className="size-4" />
                            ) : (
                              <ArrowUpRightIcon className="size-4" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-[#1B2021] truncate">
                              {tx.name}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-[#686D7A]">
                              <span className="font-mono">{tx.sku}</span>
                              <span>&middot;</span>
                              <span>{tx.time}</span>
                            </div>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-xs font-semibold tabular-nums ${
                            tx.type === "IN"
                              ? "bg-emerald-50 text-[#0D9468]"
                              : "bg-[#FFF0F2] text-[#89023E]"
                          }`}
                        >
                          {tx.change > 0 ? `+${tx.change}` : tx.change} units
                        </span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </ScrollParallaxFrame>
      </div>
    </section>
  );
}
