"use client";

import {
  AlertTriangleIcon,
  CheckIcon,
  PackageCheckIcon,
  ShieldCheckIcon,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import heroWarehouse from "@/assets/hero-warehouse.jpg";
import networkNodes from "@/assets/network-nodes.jpg";

interface PillarItem {
  id: string;
  shortLabel: string;
  title: string;
  summary: string;
  badge: string;
  image?: StaticImageData;
  imageAlt?: string;
  imageCaption?: string;
  details: string[];
  metrics: { label: string; value: string }[];
  icon: typeof PackageCheckIcon;
  guarantees: { label: string; value: string; highlight?: boolean }[];
}

const THRESHOLD_PREVIEW_ITEMS = [
  {
    sku: "SKU-4018",
    name: "Thermal Shipping Labels (Roll)",
    qty: 6,
    reorder: 20,
    status: "Low Stock" as const,
  },
  {
    sku: "SKU-2190",
    name: "Corrugated Kraft Mailer Box",
    qty: 0,
    reorder: 50,
    status: "Out of Stock" as const,
  },
  {
    sku: "SKU-7742",
    name: "Heavy-Duty Packing Tape",
    qty: 148,
    reorder: 30,
    status: "Healthy" as const,
  },
];

const PILLARS_DATA: PillarItem[] = [
  {
    id: "accuracy",
    shortLabel: "Stock Accuracy",
    title: "Zero double-selling and accurate stock balances",
    summary:
      "When team members or order channels update items at the same time, Inventry processes every change cleanly in order—so your available count never drops below zero.",
    badge: "Oversell Protection",
    image: heroWarehouse,
    imageAlt: "Automated warehouse storage modules with guided inventory carts",
    imageCaption: "Safe stock checks on every outbound dispatch",
    icon: PackageCheckIcon,
    metrics: [
      { label: "Overselling Incidents", value: "0.00%" },
      { label: "Order Validation", value: "Instant" },
      { label: "Stock Accuracy", value: "99.9%" },
    ],
    guarantees: [
      { label: "Stock accuracy", value: "Verified", highlight: true },
      { label: "Negative balances", value: "Blocked" },
      { label: "Movement trail", value: "Full history" },
    ],
    details: [
      "Outbound dispatches check available stock before saving so items are never oversold.",
      "Every stock change records the team member, timestamp, quantity, and optional notes.",
      "Clear status badges mark every product as Healthy, Low Stock, or Out of Stock.",
    ],
  },
  {
    id: "reordering",
    shortLabel: "Reorder Alerts",
    title: "Low-stock warnings before shelves run empty",
    summary:
      "Set a custom reorder point for every product. The moment on-hand quantity drops to or below that level, Inventry highlights it on your dashboard and low-stock view.",
    badge: "Early Reorder Alerts",
    icon: AlertTriangleIcon,
    metrics: [
      { label: "Threshold Checks", value: "Automatic" },
      { label: "Alert Timing", value: "Immediate" },
      { label: "Trend History", value: "30 Days" },
    ],
    guarantees: [
      { label: "Reorder warnings", value: "Real-time", highlight: true },
      { label: "Monitoring", value: "Continuous" },
      { label: "Supplier details", value: "Linked per item" },
    ],
    details: [
      "Configure custom reorder thresholds per product based on how fast it sells.",
      "Open the Low-Stock Analytics page anytime to see every item needing restock.",
      "Jump straight to the linked supplier's email and phone number to place a reorder.",
    ],
  },
  {
    id: "permissions",
    shortLabel: "Team Privacy",
    title: "Private company workspaces with role-based access",
    summary:
      "Every business gets its own strictly isolated workspace. Administrators control company settings and staff accounts, while staff focus on daily catalog and stock work.",
    badge: "Private Workspace",
    image: networkNodes,
    imageAlt:
      "Isolated architectural workspace modules connected cleanly across operations",
    imageCaption: "Isolated company records and role-based permissions",
    icon: ShieldCheckIcon,
    metrics: [
      { label: "Workspace Isolation", value: "100%" },
      { label: "Team Roles", value: "Admin & Staff" },
      { label: "Account Security", value: "Encrypted" },
    ],
    guarantees: [
      { label: "Company privacy", value: "Strictly isolated", highlight: true },
      { label: "Role permissions", value: "Admin & Staff" },
      { label: "Sign-in protection", value: "100% Secure" },
    ],
    details: [
      "Your products, suppliers, and stock history are completely private to your company.",
      "Admins can add team members and require a fresh password on first sign-in.",
      "Staff members can browse catalogs and log stock movements with full accountability.",
    ],
  },
];

function ThresholdAlertVisual() {
  return (
    <div className="mt-6 rounded-2xl border border-[#EDE1E4] bg-[#FAF3F5] overflow-hidden">
      <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[#EDE1E4] bg-white text-xs">
        <span className="font-semibold text-[#1B2021]">
          Reorder Threshold Monitor
        </span>
        <span className="font-medium text-amber-700">
          2 items need attention
        </span>
      </div>
      <div className="divide-y divide-[#F2E7EA]">
        {THRESHOLD_PREVIEW_ITEMS.map((item) => {
          const ratio = Math.min(
            100,
            Math.round((item.qty / Math.max(item.reorder * 2, 1)) * 100),
          );
          const isOut = item.status === "Out of Stock";
          const isLow = item.status === "Low Stock";
          return (
            <div
              key={item.sku}
              className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="text-sm font-medium text-[#1B2021] truncate">
                  {item.name}
                </div>
                <div className="mt-0.5 flex items-center gap-2 text-xs text-[#686D7A] font-mono">
                  <span>{item.sku}</span>
                  <span>&middot;</span>
                  <span>Reorder at {item.reorder}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="w-24 h-2 rounded-full bg-[#EFE3E6] overflow-hidden">
                  <div
                    style={{ width: `${Math.max(ratio, isOut ? 4 : 12)}%` }}
                    className={`h-full rounded-full ${
                      isOut
                        ? "bg-rose-500"
                        : isLow
                          ? "bg-amber-500"
                          : "bg-[#0D9468]"
                    }`}
                  />
                </div>
                <span className="font-mono text-xs font-semibold tabular-nums text-[#1B2021] min-w-16 whitespace-nowrap text-right">
                  {item.qty} left
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    isOut
                      ? "bg-rose-50 text-rose-700"
                      : isLow
                        ? "bg-amber-50 text-amber-800"
                        : "bg-emerald-50 text-[#0D9468]"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PillarCard({
  pillar,
  isActive,
  onVisible,
}: {
  pillar: PillarItem;
  isActive: boolean;
  onVisible: (id: string) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, {
    margin: "-25% 0px -45% 0px",
  });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isInView) {
      onVisible(pillar.id);
    }
  }, [isInView, pillar.id, onVisible]);

  return (
    <motion.article
      id={`pillar-${pillar.id}`}
      ref={cardRef}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`scroll-mt-28 lg:scroll-mt-32 rounded-2xl sm:rounded-3xl border bg-white p-6 sm:p-8 lg:p-10 transition-all duration-300 ${
        isActive
          ? "border-[#89023E]/35 shadow-[0_20px_50px_-24px_rgba(27,32,33,0.14)]"
          : "border-[#EDE1E4] shadow-2xs"
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#F2E7EA]">
        <div className="flex items-start gap-3.5 max-w-xl">
          <div
            className={`size-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
              isActive
                ? "bg-[#89023E] text-white"
                : "bg-[#FDF9FA] text-[#1B2021] border border-[#EDE1E4]"
            }`}
          >
            <pillar.icon className="size-5" />
          </div>
          <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#1B2021] leading-snug">
            {pillar.title}
          </h3>
        </div>
        <span className="text-xs font-semibold text-[#0D9468] bg-emerald-50 px-3 py-1 rounded-full shrink-0">
          {pillar.badge}
        </span>
      </div>

      {/* Summary */}
      <p className="mt-5 text-sm sm:text-base text-[#4B505E] leading-relaxed">
        {pillar.summary}
      </p>

      {/* Media or Live UI Visual */}
      {pillar.image ? (
        <div className="mt-6 rounded-2xl overflow-hidden border border-[#EDE1E4] relative bg-[#1B2021]">
          <div className="relative w-full aspect-[16/9]">
            <Image
              src={pillar.image}
              alt={pillar.imageAlt || pillar.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 720px"
              className="object-cover object-center"
            />
          </div>
          {pillar.imageCaption && (
            <div className="px-4 py-2.5 bg-[#22262E] text-xs font-medium text-slate-200 border-t border-white/10">
              {pillar.imageCaption}
            </div>
          )}
        </div>
      ) : (
        <ThresholdAlertVisual />
      )}

      {/* Metrics Strip */}
      <div className="mt-6 grid grid-cols-3 divide-x divide-[#EDE1E4] rounded-xl bg-[#FAF3F5] border border-[#EDE1E4]">
        {pillar.metrics.map((m) => (
          <div key={m.label} className="p-3.5 sm:p-4 text-center sm:text-left">
            <div className="font-heading text-lg sm:text-xl font-bold text-[#1B2021] tabular-nums">
              {m.value}
            </div>
            <div className="text-[11px] sm:text-xs text-[#686D7A] mt-0.5">
              {m.label}
            </div>
          </div>
        ))}
      </div>

      {/* Key Details */}
      <ul className="mt-6 pt-5 border-t border-[#F2E7EA] space-y-2.5">
        {pillar.details.map((detail) => (
          <li
            key={detail}
            className="flex items-start gap-2.5 text-sm text-[#30343F]"
          >
            <span className="size-5 rounded-full bg-emerald-50 text-[#0D9468] flex items-center justify-center shrink-0 mt-0.5">
              <CheckIcon className="size-3" />
            </span>
            <span className="leading-snug">{detail}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export function StickyPillars() {
  const [activePillarId, setActivePillarId] = useState("accuracy");
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 30%", "end 85%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const progressHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  const activePillar =
    PILLARS_DATA.find((p) => p.id === activePillarId) || PILLARS_DATA[0];

  const scrollToPillar = (id: string) => {
    setActivePillarId(id);
    const elem = document.getElementById(`pillar-${id}`);
    if (elem) {
      const yOffset = -112;
      const y = elem.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      id="pillars"
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#FDF9FA] border-b border-[#EDE1E4]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#1B2021] leading-[1.08]">
            Built for daily reliability on the warehouse floor
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4B505E] leading-relaxed">
            Keep every product count accounted for, catch low-stock shelves
            early, and give your whole team clear role-based access.
          </p>
        </div>

        {/* Mobile / Tablet Quick Jump Tabs */}
        <div className="flex lg:hidden gap-2 overflow-x-auto pb-2 mb-6 -mx-1 px-1">
          {PILLARS_DATA.map((pillar) => {
            const isActive = activePillarId === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => scrollToPillar(pillar.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  isActive
                    ? "bg-[#1B2021] text-white"
                    : "bg-white border border-[#EDE1E4] text-[#4B505E]"
                }`}
              >
                {pillar.shortLabel}
              </button>
            );
          })}
        </div>

        <div
          ref={containerRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 relative"
        >
          {/* Desktop Sticky Rail */}
          <aside className="hidden lg:block lg:col-span-4 relative">
            <div className="sticky top-28 rounded-3xl border border-[#EDE1E4] bg-white p-6 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#F2E7EA]">
                <motion.div
                  style={
                    shouldReduceMotion ? undefined : { height: progressHeight }
                  }
                  className="w-full bg-[#89023E] origin-top"
                />
              </div>

              <div className="pl-2 space-y-1.5">
                {PILLARS_DATA.map((pillar) => {
                  const isActive = activePillarId === pillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => scrollToPillar(pillar.id)}
                      className={`w-full text-left p-3.5 rounded-xl transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#FFF0F2] text-[#1B2021]"
                          : "text-[#4B505E] hover:bg-[#FDF9FA] hover:text-[#1B2021]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-heading text-sm font-bold">
                          {pillar.shortLabel}
                        </span>
                        {isActive && (
                          <span className="size-2 rounded-full bg-[#89023E]" />
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[#686D7A] line-clamp-1">
                        {pillar.badge}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-[#F2E7EA] pl-2">
                <div className="text-xs font-semibold text-[#686D7A] mb-3">
                  Active Safeguards
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-2 text-xs"
                  >
                    {activePillar.guarantees.map((item) => (
                      <div
                        key={item.label}
                        className="flex justify-between items-center py-1.5 px-2.5 rounded-lg bg-[#FAF3F5]"
                      >
                        <span className="text-[#4B505E]">{item.label}</span>
                        <span
                          className={`font-semibold ${
                            item.highlight ? "text-[#0D9468]" : "text-[#1B2021]"
                          }`}
                        >
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </aside>

          {/* Right Column: Pillar Detail Cards */}
          <div className="lg:col-span-8 space-y-8 lg:space-y-10">
            {PILLARS_DATA.map((pillar) => (
              <PillarCard
                key={pillar.id}
                pillar={pillar}
                isActive={activePillarId === pillar.id}
                onVisible={setActivePillarId}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
