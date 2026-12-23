"use client";

import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  CheckIcon,
  LockIcon,
  PackageCheckIcon,
  RotateCcwIcon,
  ShieldAlertIcon,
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
import { useEffect, useRef, useState } from "react";
import {
  ScrollReveal,
  SMOOTH_EASE,
} from "@/components/landing/motion-primitives";

interface PillarItem {
  id: "accuracy" | "reordering" | "permissions";
  shortLabel: string;
  title: string;
  summary: string;
  badge: string;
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

const WORKSPACE_MEMBERS = [
  {
    name: "Amina Okafor",
    email: "amina@northgatesupply.co",
    role: "Admin" as const,
    permissions: ["Catalog", "Stock Log", "Suppliers", "Team", "Settings"],
    status: "Active",
  },
  {
    name: "Devon Park",
    email: "devon@northgatesupply.co",
    role: "Staff" as const,
    permissions: ["Catalog", "Stock Log"],
    status: "Active",
  },
  {
    name: "Lina Morales",
    email: "lina@northgatesupply.co",
    role: "Staff" as const,
    permissions: ["Catalog", "Stock Log"],
    status: "New password on 1st login",
  },
];

const PILLARS_DATA: PillarItem[] = [
  {
    id: "accuracy",
    shortLabel: "Stock Accuracy",
    title: "No double-selling. Counts stay accurate.",
    summary:
      "When two people update the same product at once, Inventry applies each change in order so your stock never drops below zero.",
    badge: "Oversell Protection",
    icon: PackageCheckIcon,
    metrics: [
      { label: "Overselling", value: "0.00%" },
      { label: "Stock Checks", value: "Instant" },
      { label: "Accuracy", value: "99.9%" },
    ],
    guarantees: [
      { label: "Stock accuracy", value: "Verified", highlight: true },
      { label: "Negative balances", value: "Blocked" },
      { label: "Movement log", value: "Full history" },
    ],
    details: [
      "Outbound orders check available stock before saving so nothing gets oversold.",
      "Every update logs who made it, when it happened, how many moved, and any note you add.",
      "Each product shows a clear Healthy, Low Stock, or Out of Stock status.",
    ],
  },
  {
    id: "reordering",
    shortLabel: "Reorder Alerts",
    title: "Low-stock warnings before shelves empty",
    summary:
      "Pick a reorder level for each product. As soon as your count hits that number, Inventry flags it on your dashboard and low-stock page.",
    badge: "Early Reorder Alerts",
    icon: AlertTriangleIcon,
    metrics: [
      { label: "Level Checks", value: "Automatic" },
      { label: "Alert Timing", value: "Immediate" },
      { label: "Trend History", value: "30 Days" },
    ],
    guarantees: [
      { label: "Reorder warnings", value: "Real-time", highlight: true },
      { label: "Monitoring", value: "Always on" },
      { label: "Supplier details", value: "Linked per item" },
    ],
    details: [
      "Set a different reorder point for each product based on how fast it moves.",
      "Check the Low-Stock page anytime for a clean list of what needs restocking.",
      "Open the linked supplier email or phone number right from the product to order more.",
    ],
  },
  {
    id: "permissions",
    shortLabel: "Team Privacy",
    title: "A private workspace for your company",
    summary:
      "Your company gets its own separate workspace. Admins handle settings and staff accounts, while staff focus on products and daily stock.",
    badge: "Private Workspace",
    icon: ShieldCheckIcon,
    metrics: [
      { label: "Workspace Privacy", value: "100%" },
      { label: "Team Roles", value: "Admin & Staff" },
      { label: "Accounts", value: "Protected" },
    ],
    guarantees: [
      { label: "Company data", value: "Private", highlight: true },
      { label: "Role permissions", value: "Admin & Staff" },
      { label: "Sign-in protection", value: "Enabled" },
    ],
    details: [
      "Products, suppliers, and stock logs stay private to your business.",
      "Admins add team members and can require a fresh password on first sign-in.",
      "Staff browse products and log stock changes with their name attached to every entry.",
    ],
  },
];

function OversellProtectionVisual() {
  const [step, setStep] = useState<0 | 1 | 2>(2);
  const shouldReduceMotion = useReducedMotion();

  const stockCount = step === 0 ? 14 : 4;

  const replay = () => {
    setStep(0);
    window.setTimeout(() => setStep(1), 450);
    window.setTimeout(() => setStep(2), 1150);
  };

  return (
    <div className="mt-6 rounded-2xl border border-[#EDE1E4] bg-[#FAF3F5] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-[#EDE1E4] bg-white text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-semibold text-[#1B2021] truncate">
            Stock Out Check &middot; SKU-4018
          </span>
          <span className="rounded-full bg-[#FAF3F5] border border-[#EDE1E4] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1B2021] tabular-nums">
            {stockCount} left
          </span>
        </div>
        <button
          type="button"
          onClick={replay}
          className="inline-flex items-center gap-1 rounded-full border border-[#EDE1E4] bg-[#FDF9FA] px-2.5 py-1 text-[11px] font-semibold text-[#89023E] transition hover:bg-[#89023E] hover:text-white cursor-pointer"
        >
          <RotateCcwIcon className="size-3" />
          <span>Replay check</span>
        </button>
      </div>

      <div className="p-4 sm:p-5 space-y-2.5">
        <motion.div
          animate={{ opacity: step >= 1 ? 1 : 0.45 }}
          transition={{ duration: 0.25 }}
          className="rounded-xl border border-emerald-200/80 bg-white px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="size-7 rounded-lg bg-emerald-50 text-[#0D9468] flex items-center justify-center shrink-0">
              <CheckCircle2Icon className="size-4" />
            </span>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-semibold text-[#1B2021]">
                Order #8421 &middot; Dispatch 10 units
              </div>
              <div className="text-[11px] text-[#686D7A]">
                14 available &rarr; updated cleanly to 4 left
              </div>
            </div>
          </div>
          <span className="self-start sm:self-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#0D9468] shrink-0">
            {step >= 1 ? "Saved (-10)" : "Checking..."}
          </span>
        </motion.div>

        <motion.div
          animate={{
            opacity: step >= 2 ? 1 : 0.45,
            scale: step === 2 && !shouldReduceMotion ? [0.99, 1] : 1,
          }}
          transition={{ duration: 0.3, ease: SMOOTH_EASE }}
          className="rounded-xl border border-[#F3C6D4] bg-[#FFF0F2]/80 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="size-7 rounded-lg bg-[#89023E] text-white flex items-center justify-center shrink-0">
              <ShieldAlertIcon className="size-4" />
            </span>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-semibold text-[#1B2021]">
                Order #8422 &middot; Dispatch 8 units
              </div>
              <div className="text-[11px] text-[#89023E]">
                Only 4 left on shelf. Stopped before stock hit -4.
              </div>
            </div>
          </div>
          <span className="self-start sm:self-center rounded-full bg-[#89023E] px-2.5 py-0.5 text-[11px] font-semibold text-white shrink-0">
            {step >= 2 ? "Blocked" : "Queued"}
          </span>
        </motion.div>
      </div>
    </div>
  );
}

function ThresholdAlertVisual() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mt-6 rounded-2xl border border-[#EDE1E4] bg-[#FAF3F5] overflow-hidden">
      <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[#EDE1E4] bg-white text-xs">
        <span className="font-semibold text-[#1B2021]">
          Reorder Level Watch
        </span>
        <span className="font-medium text-amber-700">
          2 items need attention
        </span>
      </div>
      <div className="divide-y divide-[#F2E7EA]">
        {THRESHOLD_PREVIEW_ITEMS.map((item, idx) => {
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
                  <motion.div
                    initial={shouldReduceMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.1 + idx * 0.1,
                      ease: SMOOTH_EASE,
                    }}
                    style={{ width: `${Math.max(ratio, isOut ? 4 : 12)}%` }}
                    className={`h-full rounded-full origin-left ${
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

function WorkspaceRolesVisual() {
  const [roleFilter, setRoleFilter] = useState<"All" | "Admin" | "Staff">(
    "All",
  );

  const visibleMembers =
    roleFilter === "All"
      ? WORKSPACE_MEMBERS
      : WORKSPACE_MEMBERS.filter((m) => m.role === roleFilter);

  return (
    <div className="mt-6 rounded-2xl border border-[#EDE1E4] bg-[#FAF3F5] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-[#EDE1E4] bg-white text-xs">
        <div className="flex items-center gap-2">
          <LockIcon className="size-3.5 text-[#89023E]" />
          <span className="font-semibold text-[#1B2021]">
            Northgate Supply &middot; Team Access
          </span>
        </div>

        <div className="inline-flex rounded-full bg-[#FAF3F5] border border-[#EDE1E4] p-0.5 text-[11px] font-semibold">
          {(["All", "Admin", "Staff"] as const).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setRoleFilter(role)}
              className={`rounded-full px-2.5 py-0.5 transition cursor-pointer ${
                roleFilter === role
                  ? "bg-[#1B2021] text-white"
                  : "text-[#4B505E] hover:text-[#1B2021]"
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-[#F2E7EA]">
        {visibleMembers.map((member) => (
          <div
            key={member.email}
            className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-[#1B2021]">
                  {member.name}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    member.role === "Admin"
                      ? "bg-[#1B2021] text-white"
                      : "bg-white border border-[#EDE1E4] text-[#4B505E]"
                  }`}
                >
                  {member.role}
                </span>
              </div>
              <div className="mt-0.5 text-[11px] text-[#686D7A] truncate">
                {member.email} &middot; {member.status}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {member.permissions.map((perm) => (
                <span
                  key={perm}
                  className="rounded-md bg-white border border-[#EDE1E4] px-2 py-0.5 text-[10px] font-medium text-[#30343F]"
                >
                  {perm}
                </span>
              ))}
            </div>
          </div>
        ))}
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
      initial={
        shouldReduceMotion ? false : { opacity: 0, y: 26, filter: "blur(4px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, ease: SMOOTH_EASE }}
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
            className={`size-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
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

      {/* Live Interactive Product UI Demo */}
      {pillar.id === "accuracy" ? (
        <OversellProtectionVisual />
      ) : pillar.id === "reordering" ? (
        <ThresholdAlertVisual />
      ) : (
        <WorkspaceRolesVisual />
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
        <ScrollReveal className="max-w-2xl mb-10 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#1B2021] leading-[1.08]">
            Built for daily warehouse work
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4B505E] leading-relaxed">
            Keep your product counts accurate, catch low shelves before they run
            out, and keep every team member in the right role.
          </p>
        </ScrollReveal>

        {/* Mobile / Tablet Quick Jump Tabs */}
        <div className="flex lg:hidden gap-2 overflow-x-auto pb-2 mb-6 -mx-1 px-1">
          {PILLARS_DATA.map((pillar) => {
            const isActive = activePillarId === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => scrollToPillar(pillar.id)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "bg-white border border-[#EDE1E4] text-[#4B505E]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activePillarMobile"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#1B2021]"
                  />
                )}
                <span className="relative z-10">{pillar.shortLabel}</span>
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
                      className={`relative w-full text-left p-3.5 rounded-xl transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#1B2021]"
                          : "text-[#4B505E] hover:bg-[#FDF9FA] hover:text-[#1B2021]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activePillarRail"
                          transition={{
                            type: "spring",
                            stiffness: 320,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-xl bg-[#FFF0F2]"
                        />
                      )}
                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span className="font-heading text-sm font-bold">
                          {pillar.shortLabel}
                        </span>
                        {isActive && (
                          <motion.span
                            layoutId="activePillarDot"
                            className="size-2 rounded-full bg-[#89023E]"
                          />
                        )}
                      </div>
                      <p className="relative z-10 mt-1 text-xs text-[#686D7A] line-clamp-1">
                        {pillar.badge}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-[#F2E7EA] pl-2">
                <div className="text-xs font-semibold text-[#686D7A] mb-3">
                  Built-In Checks
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: SMOOTH_EASE }}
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
