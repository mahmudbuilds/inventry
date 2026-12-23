"use client";

import { ArrowRightIcon, PlusIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import {
  ScrollReveal,
  SMOOTH_EASE,
} from "@/components/landing/motion-primitives";

const FAQS = [
  {
    q: "How does Inventry stop negative stock and overselling?",
    a: "Every time someone logs a dispatch, Inventry checks what is actually on hand. If the number entered is higher than your available stock, it blocks the entry so your count never goes below zero.",
  },
  {
    q: "How do low-stock alerts work?",
    a: "Each product has its own reorder level. Once stock drops to or below that number, the product shows up on your dashboard and on the Low-Stock page so you can restock in time.",
  },
  {
    q: "What stock changes can we record?",
    a: "You can log Stock In for supplier deliveries and Stock Out for outgoing orders. Each entry saves the product, quantity, time, optional note, and the team member who logged it.",
  },
  {
    q: "Can we organize products by category and supplier?",
    a: "Yes. Set up categories and supplier profiles with contact emails and phone numbers, then link them to each product. Category summaries show total units and average price at a glance.",
  },
  {
    q: "Can more than one person use our company account?",
    a: "Yes. Whoever signs up first starts as the Company Admin and can add staff from User Management. You can assign Admin or Staff roles and ask new staff to set their own password on first sign-in.",
  },
  {
    q: "Who can see our company's inventory?",
    a: "Only your team. Every business gets its own separate workspace, so your products, suppliers, and stock history are never visible to any other company.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#FDF9FA]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Sticky Left Column */}
        <div className="lg:col-span-5">
          <ScrollReveal className="lg:sticky lg:top-28">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#1B2021] leading-[1.08]">
              Common questions
            </h2>
            <p className="mt-4 text-base text-[#4B505E] leading-relaxed">
              Quick answers on how Inventry keeps stock accurate, handles
              reorders, and manages team access.
            </p>
            <Link
              href="/signup"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1B2021] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#89023E] group"
            >
              <span>Create your free workspace</span>
              <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>
        </div>

        {/* Numbered Hairline Accordion List */}
        <div className="lg:col-span-7 border-t border-[#DFCFD4] divide-y divide-[#DFCFD4]">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <motion.div
                key={faq.q}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: SMOOTH_EASE,
                }}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full text-left py-5 sm:py-6 flex items-center justify-between gap-4 group cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-mono text-xs font-medium text-[#89023E] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-heading text-base sm:text-lg font-semibold text-[#1B2021] group-hover:text-[#89023E] transition-colors">
                      {faq.q}
                    </span>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className={`size-8 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                      isOpen
                        ? "border-[#89023E] bg-[#89023E] text-white"
                        : "border-[#DFCFD4] bg-white text-[#1B2021] group-hover:border-[#1B2021]"
                    }`}
                  >
                    <PlusIcon className="size-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-8 pr-6 text-sm sm:text-base text-[#4B505E] leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
