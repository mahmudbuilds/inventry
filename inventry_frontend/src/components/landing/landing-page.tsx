"use client";

import { FaqSection } from "./faq-section";
import { MinimalClosing } from "./minimal-closing";
import { MinimalHero } from "./minimal-hero";
import { MinimalNavbar } from "./minimal-navbar";
import { NetworkShowcase } from "./network-showcase";
import { StickyPillars } from "./sticky-pillars";
import { WorkflowSteps } from "./workflow-steps";

interface LandingPageProps {
  user: {
    name?: string;
    email?: string;
    role?: string;
    company?: { name: string };
  } | null;
}

export function LandingPage({ user }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#FDF9FA] text-[#1B2021] font-sans selection:bg-[#89023E] selection:text-white antialiased overflow-x-clip relative">
      <MinimalNavbar user={user} />

      <main>
        <MinimalHero />
        <StickyPillars />
        <NetworkShowcase />
        <WorkflowSteps />
        <FaqSection />
        <MinimalClosing user={user} />
      </main>
    </div>
  );
}
