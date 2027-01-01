"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Database,
  Download,
  GitBranch,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const LEAK_STEPS = [
  {
    icon: Download,
    title: "Lead arrives",
    desc: "From a property portal, ad campaign, website, or referral — at real acquisition cost.",
    lost: false,
  },
  {
    icon: Clock,
    title: "Follow-up slips",
    desc: "Busy sales teams reply late, once, or not at all. Buyer intent cools within days.",
    lost: false,
  },
  {
    icon: GitBranch,
    title: "Systems don’t talk",
    desc: "CRM, marketing, and sales live in separate tools. Nobody sees the complete journey.",
    lost: false,
  },
  {
    icon: AlertTriangle,
    title: "Revenue walks away",
    desc: "The buyer purchases through another agency. Your paid lead sits cold in a spreadsheet.",
    lost: true,
  },
];

const RECOVERED_STEPS = [
  {
    icon: Database,
    title: "Database unified & checked",
    desc: "Dormant CRM & CSV contacts are normalized, deduplicated, and verified for consent.",
  },
  {
    icon: Sparkles,
    title: "Personalised reactivation",
    desc: "Approved AI campaigns reach out based on each buyer’s prior property interest.",
  },
  {
    icon: CheckCircle2,
    title: "AI qualifies & hands over",
    desc: "Enquiries are answered using approved facts and qualified before reaching your advisors.",
  },
  {
    icon: CalendarCheck,
    title: "Appointment booked & tracked",
    desc: "Meetings land directly on your calendar with reminders and full pipeline attribution.",
  },
];

const PROBLEM_CARDS = [
  {
    icon: Database,
    iconBg: "bg-electric/11 text-electric",
    title: "Dormant databases",
    desc: "Thousands of past enquiries sit idle in CRMs and spreadsheets with no structured system to wake them up.",
  },
  {
    icon: RefreshCw,
    iconBg: "bg-teal/11 text-teal",
    title: "Inconsistent follow-up",
    desc: "Delayed, one-off outreach loses high-value property prospects who needed steady nurturing, not a single call.",
  },
  {
    icon: ShieldCheck,
    iconBg: "bg-navy/10 text-navy",
    title: "Not enough investor trust",
    desc: "Property buyers need education and proof before booking a meeting. Most teams publish too little, too generically.",
  },
  {
    icon: BarChart3,
    iconBg: "bg-amber-400/20 text-[#9A6B06]",
    title: "No revenue visibility",
    desc: "Leadership can’t see exactly where opportunities leak between first enquiry, follow-up, and booked appointment.",
  },
];

export function ProblemSection() {
  const [mode, setMode] = useState<"before" | "after">("before");

  return (
    <section id="problem" className="bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="The Problem"
          title="You already paid for the leads. They’re sitting in your CRM, going cold."
          description="Agencies and developers spend heavily on portals, ads, and referrals — then lose the return to slow follow-up, disconnected tools, and manual conversations. High-value property decisions demand consistent, trusted contact."
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-12">
          {/* Left — Interactive Before / After Pipeline Comparison */}
          <div className="shadow-brand-sm rounded-[26px] border border-line bg-white p-6 sm:p-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-extrabold text-navy">
                {mode === "before"
                  ? "How a lead gets lost today"
                  : "How Leadvertize recovers it"}
              </h3>

              <div
                className="inline-flex rounded-xl border border-line bg-surface p-1 text-xs font-bold"
                role="tablist"
                aria-label="Compare manual workflow vs Leadvertize"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "before"}
                  onClick={() => setMode("before")}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 transition-colors ${
                    mode === "before"
                      ? "bg-white text-navy shadow-xs"
                      : "text-muted hover:text-navy"
                  }`}
                >
                  Today
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "after"}
                  onClick={() => setMode("after")}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 transition-colors ${
                    mode === "after"
                      ? "bg-teal text-white shadow-xs"
                      : "text-muted hover:text-navy"
                  }`}
                >
                  With Leadvertize
                </button>
              </div>
            </div>

            <div className="flex flex-col">
              {mode === "before"
                ? LEAK_STEPS.map((step, idx) => {
                    const Icon = step.icon;
                    const isLast = idx === LEAK_STEPS.length - 1;
                    return (
                      <div
                        key={step.title}
                        className={`relative flex gap-4 ${isLast ? "" : "pb-6"}`}
                      >
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-[19px] top-11 w-[2px] border-l-2 border-dashed border-[#C4D6EC]"
                          />
                        )}
                        <span
                          className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                            step.lost
                              ? "border-[#F3D9BE] bg-[#FDF0E6] text-[#B3541E]"
                              : "border-line bg-surface text-electric"
                          }`}
                        >
                          <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
                        </span>
                        <div>
                          <strong
                            className={`block text-[0.98rem] font-bold ${
                              step.lost ? "text-[#B3541E]" : "text-ink"
                            }`}
                          >
                            {step.title}
                          </strong>
                          <p className="mt-0.5 text-sm leading-relaxed text-muted">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })
                : RECOVERED_STEPS.map((step, idx) => {
                    const Icon = step.icon;
                    const isLast = idx === RECOVERED_STEPS.length - 1;
                    return (
                      <div
                        key={step.title}
                        className={`relative flex gap-4 ${isLast ? "" : "pb-6"}`}
                      >
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-[19px] top-11 w-[2px] bg-gradient-to-b from-electric/40 to-teal/40"
                          />
                        )}
                        <span
                          className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                            isLast
                              ? "border-teal/30 bg-teal/12 text-teal"
                              : "border-electric/20 bg-electric/10 text-electric"
                          }`}
                        >
                          <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
                        </span>
                        <div>
                          <strong
                            className={`block text-[0.98rem] font-bold ${
                              isLast ? "text-teal-dark" : "text-ink"
                            }`}
                          >
                            {step.title}
                          </strong>
                          <p className="mt-0.5 text-sm leading-relaxed text-muted">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
            </div>
          </div>

          {/* Right — 4 Bento Problem Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PROBLEM_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="rounded-[22px] border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#BCD2EF] hover:shadow-brand-sm"
                >
                  <span
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${card.iconBg}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="text-[1.08rem] font-extrabold text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {card.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
