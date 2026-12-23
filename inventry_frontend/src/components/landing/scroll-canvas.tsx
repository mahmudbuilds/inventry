"use client";

import {
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  CheckCircle2Icon,
  ShieldAlertIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";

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
        `Dispatch of 16 units blocked automatically — only ${stockTotal} units left in stock.`,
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
      `Oversell protection prevented an order for ${requested.toLocaleString()} units because only ${stockTotal.toLocaleString()} are available.`,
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
        <div className="max-w-2xl mb-10 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#1B2021] leading-[1.08]">
            Instant real-time stock updates, protected from overselling
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4B505E] leading-relaxed">
            Try receiving shipments and dispatching orders below. Every balance
            updates immediately and refuses deductions that would push inventory
            below zero.
          </p>
        </div>

        {/* Architectural Simulator Workspace */}
        <div className="rounded-2xl sm:rounded-3xl border border-[#EDE1E4] bg-white shadow-[0_18px_48px_-24px_rgba(27,32,33,0.12)] overflow-hidden">
          {/* Status Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-4 border-b border-[#EDE1E4] bg-[#FAF3F5] text-xs">
            <div className="flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-semibold text-[#1B2021]">
                Live Stock Balance Simulator
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#FFF0F2] text-[#89023E] px-3 py-1 font-medium">
                Real-Time Sync
              </span>
              <span className="rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 font-medium">
                Oversell Guard Active
              </span>
            </div>
          </div>

          {/* Two-Column Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#EDE1E4]">
            {/* Left: Counter & Action Controls */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#686D7A]">
                  Available Stock on Hand
                </div>
                <div className="mt-3 flex flex-wrap items-baseline gap-3">
                  <motion.span
                    key={stockTotal}
                    initial={
                      shouldReduceMotion ? false : { scale: 0.96, opacity: 0.7 }
                    }
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.25 }}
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
                    Verified
                  </span>
                </div>
                <p className="mt-3 text-sm text-[#4B505E] leading-relaxed">
                  Click below to log incoming deliveries or outgoing customer
                  dispatches, or test what happens when an order exceeds stock.
                </p>
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleSimulateIntake}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B2021] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#0D9468] active:scale-[0.98] cursor-pointer"
                  >
                    <ArrowDownLeftIcon className="size-4" />
                    <span>Receive +32</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSimulateDispatch}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFCFD4] bg-white px-4 py-3 text-xs font-semibold text-[#1B2021] transition hover:border-[#89023E] hover:text-[#89023E] active:scale-[0.98] cursor-pointer"
                  >
                    <ArrowUpRightIcon className="size-4" />
                    <span>Dispatch -16</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleTestOversell}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#D8C6CC] bg-[#FAF3F5] px-4 py-2.5 text-xs font-medium text-[#4B505E] transition hover:border-amber-500/60 hover:text-amber-800 hover:bg-amber-50/60 cursor-pointer"
                >
                  <ShieldAlertIcon className="size-3.5 text-amber-600" />
                  <span>
                    Test Oversell Guard (Request{" "}
                    {(stockTotal + 50).toLocaleString()} units)
                  </span>
                </button>

                <AnimatePresence>
                  {guardNotice && (
                    <motion.div
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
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
                  Recent Stock Activity
                </span>
                <span className="text-xs text-[#767B88]">
                  Updates instantly
                </span>
              </div>

              <div className="divide-y divide-[#F2E7EA]">
                <AnimatePresence initial={false}>
                  {transactions.map((tx) => (
                    <motion.div
                      key={tx.id}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: -8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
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
      </div>
    </section>
  );
}
