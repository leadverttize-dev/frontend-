"use client";

import React, { useState } from "react";
import { Check, ShieldCheck } from "lucide-react";

interface ActItem {
  roman: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  specHeader: string;
  specBadge: string;
  rows: { label: string; detail: string; status: string }[];
  guardrail: string;
}

const ACTS: ActItem[] = [
  {
    roman: "I.",
    code: "ACT 01 · DATA",
    title: "Connect & Segment",
    subtitle: "Clean dormant spreadsheets into eligible buyer lists.",
    description:
      "Import leads from your CRM or CSV exports with automatic deduplication, field normalization, and consent eligibility verification before a single message is drafted.",
    bullets: [
      "Preview & validate CSV columns with row-level error summaries",
      "Segment by location interest, property type, budget, and inactivity",
      "Enforce opt-out suppression lists automatically",
    ],
    specHeader: "Audience Eligibility Ledger",
    specBadge: "CONSENT GATED",
    rows: [
      {
        label: "Dubai Marina · 2BR Investors (90d+ cold)",
        detail: "Valid phone/email · Lawful contact basis confirmed",
        status: "ELIGIBLE",
      },
      {
        label: "Off-Plan Waterfront Enquiries",
        detail: "Matched to active developer inventory",
        status: "SEGMENTED",
      },
      {
        label: "Unsubscribed / Do-Not-Contact",
        detail: "Suppressed automatically across all campaigns",
        status: "BLOCKED",
      },
    ],
    guardrail: "No contact is ever messaged simply because they appear in a CSV.",
  },
  {
    roman: "II.",
    code: "ACT 02 · OUTREACH",
    title: "Draft & Approve",
    subtitle: "Personalised reactivation gated by your team.",
    description:
      "Leadvertize drafts tailored messages using approved business facts and each prospect’s prior interest — pausing for human review and approval before controlled batch delivery.",
    bullets: [
      "Personalised copy grounded in your brand voice and approved FAQs",
      "Mandatory manager approval before outbound batches launch",
      "Quiet-hour scheduling and instant stop-on-reply controls",
    ],
    specHeader: "Campaign Sign-Off Sheet",
    specBadge: "HUMAN REVIEW",
    rows: [
      {
        label: "Personalised Drafts Generated",
        detail: "References buyer’s prior unit interest — zero generic fluff",
        status: "DRAFTED",
      },
      {
        label: "Sales Manager Approval",
        detail: "Audience, copy, channel, and schedule explicitly signed off",
        status: "APPROVED",
      },
      {
        label: "Auto-Stop Safeguards",
        detail: "Halts sequence immediately upon reply or opt-out",
        status: "ARMED",
      },
    ],
    guardrail: "AI never silently launches or modifies approved outbound campaigns.",
  },
  {
    roman: "III.",
    code: "ACT 03 · INBOX",
    title: "Qualify & Handoff",
    subtitle: "Prompt AI replies with instant human takeover.",
    description:
      "Inbound replies are answered promptly using strictly approved property documentation — capturing budget, timeline, and purchase purpose before handing warm buyers to your advisors.",
    bullets: [
      "Answers strictly from verified agency knowledge — never inventing prices",
      "Captures location, property type, budget range, and purchase timeline",
      "One-click human takeover, assignment, and pause from a shared inbox",
    ],
    specHeader: "Live Qualification Brief",
    specBadge: "TAKEOVER READY",
    rows: [
      {
        label: "Approved FAQ Response Sent",
        detail: "Community overview & payment milestone shared accurately",
        status: "AI ACTIVE",
      },
      {
        label: "Investor Profile Structured",
        detail: "Budget · Unit Type · Target Quarter logged to timeline",
        status: "QUALIFIED",
      },
      {
        label: "Bespoke Financing Question",
        detail: "Escalated cleanly to Senior Property Advisor",
        status: "ESCALATED",
      },
    ],
    guardrail: "Low-confidence or unapproved questions always escalate to a human.",
  },
  {
    roman: "IV.",
    code: "ACT 04 · REVENUE",
    title: "Book & Attribute",
    subtitle: "Fill advisor calendars with transparent pipeline proof.",
    description:
      "Qualified buyers book directly into supported calendars with reminders and full conversation briefs, while leadership tracks every stage from dormant contact to confirmed meeting.",
    bullets: [
      "Timezone-aware calendar booking & automated attendance reminders",
      "Structured handover brief attached directly to each appointment",
      "Clear stage progression reporting with defined measurement windows",
    ],
    specHeader: "Revenue Attribution Report",
    specBadge: "RECONCILED",
    rows: [
      {
        label: "Consultation Confirmed",
        detail: "Linked to originating reactivation wave & advisor",
        status: "BOOKED",
      },
      {
        label: "Pre-Call Reminder Delivered",
        detail: "Attendance confirmed with easy reschedule option",
        status: "CONFIRMED",
      },
      {
        label: "Funnel Metrics Logged",
        detail: "Replies, opt-outs, and meetings reconciled accurately",
        status: "MEASURED",
      },
    ],
    guardrail: "Appointments are reported transparently — never overstated as closed sales.",
  },
];

const FIVE_ENGINES = [
  "Lead Reactivation",
  "Authority & Content",
  "Prospecting & Outreach",
  "AI Sales Agent",
  "Revenue Operations",
];

export function PlatformSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const act = ACTS[activeIdx];

  return (
    <section
      id="how-it-works"
      className="border-b border-espresso-card bg-espresso py-20 text-paper lg:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-terracotta-light">
              02 / The System
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-medium leading-[1.08] text-paper sm:text-[2.8rem]">
              Four acts from dormant contact to{" "}
              <span className="italic text-terracotta-light">
                booked meeting.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-stone-400">
            Select a chapter to inspect how Leadvertize keeps your team in
            control at every step.
          </p>
        </div>

        {/* Interactive Chapter Selector (Left) + Architectural Spec Sheet (Right) */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Chapters (5 cols) */}
          <div
            role="tablist"
            aria-label="Four acts of Leadvertize"
            className="divide-y divide-white/10 border-b border-white/10 lg:col-span-5"
          >
            {ACTS.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex w-full cursor-pointer items-baseline gap-5 py-6 text-left transition-all ${
                    selected ? "text-paper" : "text-stone-400 hover:text-stone-200"
                  }`}
                >
                  <span
                    className={`font-editorial text-2xl italic transition-colors ${
                      selected ? "text-terracotta-light" : "text-stone-500"
                    }`}
                  >
                    {item.roman}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono-tech block text-[0.65rem] uppercase tracking-[0.14em] text-stone-500">
                      {item.code}
                    </span>
                    <strong className="font-editorial mt-1 block text-2xl font-medium tracking-[-0.02em] sm:text-[1.7rem]">
                      {item.title}
                    </strong>
                    {selected && (
                      <p className="mt-2 text-sm leading-relaxed text-stone-300">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Spec Sheet (7 cols) */}
          <div
            key={act.code}
            role="tabpanel"
            className="border border-white/15 bg-espresso-soft p-6 sm:p-8 lg:col-span-7 lg:p-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
              <div>
                <span className="font-mono-tech text-[0.68rem] uppercase tracking-[0.14em] text-terracotta-light">
                  {act.code}
                </span>
                <h3 className="font-editorial mt-1 text-2xl font-medium text-paper">
                  {act.specHeader}
                </h3>
              </div>
              <span className="font-mono-tech border border-terracotta-light/40 bg-terracotta/15 px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-terracotta-light">
                {act.specBadge}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-stone-300 sm:text-[0.95rem]">
              {act.description}
            </p>

            {/* Clean Ledger Rows */}
            <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {act.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-start justify-between gap-4 py-3.5"
                >
                  <div className="min-w-0">
                    <strong className="block text-sm font-semibold text-paper">
                      {row.label}
                    </strong>
                    <span className="mt-0.5 block text-xs text-stone-400">
                      {row.detail}
                    </span>
                  </div>
                  <span className="font-mono-tech shrink-0 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-terracotta-light">
                    {row.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Key Capabilities */}
            <ul className="mt-6 space-y-2.5">
              {act.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-stone-200 sm:text-sm"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-light"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-2.5 border-t border-white/12 pt-5 text-xs text-stone-300">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-terracotta-light"
                aria-hidden="true"
              />
              <span>{act.guardrail}</span>
            </div>
          </div>
        </div>

        {/* Architectural Footer Ticker of the 5 Engines */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
          <span className="font-mono-tech text-[0.68rem] uppercase tracking-[0.16em] text-stone-400">
            5 Connected Engines
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {FIVE_ENGINES.map((engine, i) => (
              <span
                key={engine}
                className="font-mono-tech text-xs text-stone-300"
              >
                <span className="mr-1.5 text-terracotta-light">0{i + 1}</span>
                {engine}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
