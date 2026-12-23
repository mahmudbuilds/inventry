"use client";

import { ArrowRightIcon, PlusIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

const FAQS = [
  {
    q: "How does Inventry prevent negative stock and overselling?",
    a: "When you record a stock dispatch, Inventry checks available quantity right away. If someone enters more items than you have on hand, the action is stopped automatically so your balance never drops below zero.",
  },
  {
    q: "How do low-stock alerts work?",
    a: "Every product includes a custom reorder threshold. When on-hand inventory drops to or below that level, the item is highlighted on your main dashboard and listed on the Low-Stock Analytics page.",
  },
  {
    q: "What types of stock movements can I log?",
    a: "You can record Stock In (incoming supplier restocks) and Stock Out (outgoing customer dispatches). Each entry logs the product, quantity, date and time, optional notes, and the team member who recorded it.",
  },
  {
    q: "Can I organize products by category and supplier?",
    a: "Yes. You can create product categories and supplier profiles with contact emails and phone numbers. Every product links to a category and supplier, with summary reports showing total units and average prices per category.",
  },
  {
    q: "Can multiple team members access our company account?",
    a: "Yes. The person who signs up becomes the Company Admin and can add staff accounts from User Management. Admins can assign Admin or Staff roles and require staff to set a new password on their first sign-in.",
  },
  {
    q: "How is our company's data kept private and secure?",
    a: "Every company has its own private workspace. Your products, suppliers, and stock history are never visible to other companies, and all accounts are protected with encrypted sign-in sessions.",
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
          <div className="lg:sticky lg:top-28">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#1B2021] leading-[1.08]">
              Questions teams ask before getting started
            </h2>
            <p className="mt-4 text-base text-[#4B505E] leading-relaxed">
              Straightforward answers about how Inventry protects stock counts,
              tracks reorders, and organizes team permissions.
            </p>
            <Link
              href="/signup"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#89023E] hover:text-[#6E0232] transition-colors group"
            >
              <span>Create your free workspace</span>
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Hairline Accordion List */}
        <div className="lg:col-span-7 border-t border-[#DFCFD4] divide-y divide-[#DFCFD4]">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full text-left py-5 sm:py-6 flex items-center justify-between gap-4 group cursor-pointer"
                >
                  <span className="font-heading text-base sm:text-lg font-semibold text-[#1B2021] group-hover:text-[#89023E] transition-colors">
                    {faq.q}
                  </span>
                  <span
                    className={`size-8 rounded-full border border-[#DFCFD4] bg-white flex items-center justify-center text-[#1B2021] shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "rotate-45 border-[#89023E] bg-[#89023E] text-white"
                        : "group-hover:border-[#1B2021]"
                    }`}
                  >
                    <PlusIcon className="size-4" />
                  </span>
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
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-8 text-sm sm:text-base text-[#4B505E] leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
