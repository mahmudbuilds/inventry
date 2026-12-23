"use client";

import {
  AlertTriangleIcon,
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  PackageSearchIcon,
  RefreshCwIcon,
  TrendingUpIcon,
  TruckIcon,
  UsersIcon,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import {
  ScrollReveal,
  SMOOTH_EASE,
} from "@/components/landing/motion-primitives";

const SAMPLE_SKUS = [
  {
    sku: "INV-1042",
    name: "Wireless Barcode Scanner",
    category: "Hardware",
    stock: 64,
    status: "Healthy",
  },
  {
    sku: "INV-2088",
    name: "Thermal Shipping Roll (500)",
    category: "Packaging",
    stock: 8,
    status: "Low Stock",
  },
  {
    sku: "INV-3310",
    name: "Heavy-Duty Pallet Wrap",
    category: "Supplies",
    stock: 192,
    status: "Healthy",
  },
];

const SECONDARY_CAPABILITIES = [
  {
    id: "low-stock",
    title: "Low-stock alerts",
    description:
      "Items that hit their reorder point show up right away on your dashboard and low-stock list.",
    icon: AlertTriangleIcon,
  },
  {
    id: "turnover",
    title: "Stock turnover",
    description:
      "Compare outgoing volume against what is on the shelf to spot fast sellers and slow stock.",
    icon: TrendingUpIcon,
  },
  {
    id: "suppliers",
    title: "Supplier directory",
    description:
      "Keep vendor emails, phone numbers, and linked products together so reordering is quick.",
    icon: TruckIcon,
  },
  {
    id: "users",
    title: "Team roles",
    description:
      "Add staff to your company workspace with Admin or Staff roles and first-login password setup.",
    icon: UsersIcon,
  },
];

export function FeaturesBento() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ["start end", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  const leftPanelY = useTransform(smoothScroll, [0, 1], [18, -12]);
  const rightPanelY = useTransform(smoothScroll, [0, 1], [34, -22]);

  return (
    <section
      id="features"
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white border-b border-[#EDE1E4]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <ScrollReveal className="max-w-2xl mb-12 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#1B2021] leading-[1.08]">
            Everything you need from day one
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4B505E] leading-relaxed">
            Organize your catalog, log deliveries and dispatches, keep supplier
            contacts close, and watch what moves fastest in one place.
          </p>
        </ScrollReveal>

        {/* Top Asymmetric Feature Showcase with subtle scroll-driven depth */}
        <div
          ref={showcaseRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6"
        >
          {/* Primary Wide Panel: Catalog & SKU Management */}
          <motion.div
            style={shouldReduceMotion ? undefined : { y: leftPanelY }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.6, ease: SMOOTH_EASE }}
            className="lg:col-span-7 rounded-2xl sm:rounded-3xl border border-[#EDE1E4] bg-[#FAF3F5] p-6 sm:p-8 flex flex-col justify-between gap-6 will-change-transform"
          >
            <div>
              <div className="size-11 rounded-xl bg-white border border-[#EDE1E4] flex items-center justify-center text-[#89023E]">
                <PackageSearchIcon className="size-5" />
              </div>
              <h3 className="mt-4 font-heading text-xl sm:text-2xl font-bold text-[#1B2021]">
                Product and SKU catalog
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#4B505E] leading-relaxed max-w-xl">
                Track every item with its SKU, category, supplier, unit price,
                and custom reorder point.
              </p>
            </div>

            {/* Crisp Mini Catalog Table Preview */}
            <div className="rounded-xl border border-[#EDE1E4] bg-white overflow-hidden">
              <div className="grid grid-cols-12 gap-2 px-4 py-2.5 bg-[#FDF9FA] border-b border-[#EDE1E4] text-[11px] font-semibold uppercase tracking-wider text-[#686D7A]">
                <span className="col-span-6 sm:col-span-5">Product</span>
                <span className="hidden sm:block sm:col-span-3">Category</span>
                <span className="col-span-3 sm:col-span-2 text-right">
                  Stock
                </span>
                <span className="col-span-3 sm:col-span-2 text-right">
                  Status
                </span>
              </div>
              <div className="divide-y divide-[#F2E7EA] text-xs">
                {SAMPLE_SKUS.map((item, idx) => (
                  <motion.div
                    key={item.sku}
                    initial={
                      shouldReduceMotion ? false : { opacity: 0, x: -10 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.1 + idx * 0.08,
                      ease: SMOOTH_EASE,
                    }}
                    className="grid grid-cols-12 gap-2 items-center px-4 py-3 hover:bg-[#FDF9FA] transition-colors"
                  >
                    <div className="col-span-6 sm:col-span-5 min-w-0">
                      <div className="font-medium text-[#1B2021] truncate">
                        {item.name}
                      </div>
                      <div className="font-mono text-[11px] text-[#686D7A]">
                        {item.sku}
                      </div>
                    </div>
                    <span className="hidden sm:block sm:col-span-3 text-[#4B505E]">
                      {item.category}
                    </span>
                    <span className="col-span-3 sm:col-span-2 text-right font-mono font-semibold tabular-nums text-[#1B2021]">
                      {item.stock}
                    </span>
                    <div className="col-span-3 sm:col-span-2 flex justify-end">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          item.status === "Low Stock"
                            ? "bg-amber-50 text-amber-800"
                            : "bg-emerald-50 text-[#0D9468]"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Secondary Featured Panel: Stock Movements */}
          <motion.div
            style={shouldReduceMotion ? undefined : { y: rightPanelY }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.65, delay: 0.08, ease: SMOOTH_EASE }}
            className="lg:col-span-5 rounded-2xl sm:rounded-3xl border border-[#1B2021] bg-[#1B2021] text-white p-6 sm:p-8 flex flex-col justify-between gap-6 will-change-transform"
          >
            <div>
              <div className="size-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#EA638C]">
                <RefreshCwIcon className="size-5" />
              </div>
              <h3 className="mt-4 font-heading text-xl sm:text-2xl font-bold text-white">
                Stock In and Stock Out history
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                Log incoming deliveries and outgoing orders in seconds. Each
                entry saves the team member, timestamp, and any shipment note.
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: 0.15, ease: SMOOTH_EASE }}
                whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                className="flex items-center justify-between rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 transition-colors hover:bg-white/[0.09]"
              >
                <div className="flex items-center gap-2.5">
                  <ArrowDownLeftIcon className="size-4 text-emerald-400" />
                  <div>
                    <div className="font-semibold text-white">
                      Stock In (Restock)
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Supplier delivery &middot; PO #409
                    </div>
                  </div>
                </div>
                <span className="font-mono font-semibold text-emerald-400 tabular-nums">
                  +120
                </span>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: 0.25, ease: SMOOTH_EASE }}
                whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                className="flex items-center justify-between rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 transition-colors hover:bg-white/[0.09]"
              >
                <div className="flex items-center gap-2.5">
                  <ArrowUpRightIcon className="size-4 text-[#EA638C]" />
                  <div>
                    <div className="font-semibold text-white">
                      Stock Out (Dispatch)
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Order dispatch &middot; Checked stock
                    </div>
                  </div>
                </div>
                <span className="font-mono font-semibold text-[#EA638C] tabular-nums">
                  -24
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural Hairline Strip (4 Capabilities) */}
        <div className="rounded-2xl sm:rounded-3xl border border-[#EDE1E4] bg-[#FAF3F5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-[#EDE1E4] overflow-hidden">
          {SECONDARY_CAPABILITIES.map((feat, idx) => (
            <motion.div
              key={feat.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.07,
                ease: SMOOTH_EASE,
              }}
              className={`p-6 sm:p-7 flex flex-col gap-3 transition-colors duration-200 hover:bg-white/75 ${
                idx % 2 === 0 ? "sm:border-r lg:border-r" : "lg:border-r"
              } ${idx < 2 ? "sm:border-b lg:border-b-0" : ""} ${
                idx === 3 ? "lg:border-r-0" : ""
              } border-[#EDE1E4]`}
            >
              <div className="size-10 rounded-xl bg-white border border-[#EDE1E4] flex items-center justify-center text-[#89023E]">
                <feat.icon className="size-4.5" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#1B2021]">
                {feat.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4B505E] leading-relaxed">
                {feat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
