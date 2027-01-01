"use client";

import React, { useState } from "react";
import {
  CalendarCheck2,
  Check,
  Database,
  MessageSquareText,
  Send,
  ShieldCheck,
} from "lucide-react";

interface StageItem {
  id: string;
  number: string;
  label: string;
  title: string;
  summary: string;
  icon: typeof Database;
  bullets: string[];
  previewTitle: string;
  previewBadge: string;
  previewItems: { label: string; meta: string; status: string }[];
  guardrail: string;
}

const STAGES: StageItem[] = [
  {
    id: "connect",
    number: "01",
    label: "Connect & Segment",
    title: "Turn messy spreadsheets into clean buyer segments",
    summary:
      "Import leads from your CRM or CSV exports with automatic deduplication, field normalization, and consent eligibility checks.",
    icon: Database,
    bullets: [
      "Preview & validate CSV columns before committing records",
      "Filter by property type, budget, location, and inactivity window",
      "Automatically exclude opt-outs and suppressed contacts",
    ],
    previewTitle: "Audience Eligibility Preview",
    previewBadge: "Consent Verified",
    previewItems: [
      {
        label: "Dubai Marina · 2BR Investors (90d+ cold)",
        meta: "Valid phone/email · Opt-in confirmed",
        status: "Eligible",
      },
      {
        label: "Off-Plan Waterfront Enquiries",
        meta: "Matched to Q2 developer launch inventory",
        status: "Segmented",
      },
      {
        label: "Unsubscribed / Do-Not-Contact Records",
        meta: "Blocked automatically by suppression guard",
        status: "Protected",
      },
    ],
    guardrail: "No contact is messaged just because they exist in an uploaded file.",
  },
  {
    id: "reactivate",
    number: "02",
    label: "Reactivate & Nurture",
    title: "Launch personalised campaigns your team approves first",
    summary:
      "AI drafts contextual follow-ups grounded in your approved business knowledge and each lead’s history — waiting for human approval before sending.",
    icon: Send,
    bullets: [
      "Personalised outreach tailored to past property interest",
      "Mandatory human review and approval before campaign launch",
      "Controlled send batches respecting local quiet hours",
    ],
    previewTitle: "Campaign Approval Gate",
    previewBadge: "Human Review",
    previewItems: [
      {
        label: "Draft Generated From Approved Property Brief",
        meta: "Brand voice: Professional & advisory",
        status: "Ready",
      },
      {
        label: "Sales Manager Approval",
        meta: "Previewed audience, copy, channel & schedule",
        status: "Approved",
      },
      {
        label: "Auto-Stop Triggers Active",
        meta: "Pauses immediately on reply or opt-out",
        status: "Enabled",
      },
    ],
    guardrail: "AI never silently launches or alters approved outbound campaigns.",
  },
  {
    id: "qualify",
    number: "03",
    label: "AI Qualify & Handoff",
    title: "Answer enquiries promptly with instant human takeover",
    summary:
      "When a prospect replies, the AI Sales Agent captures location, budget, and timeline using only approved facts — or escalates straight to your advisor.",
    icon: MessageSquareText,
    bullets: [
      "Replies only from your verified agency knowledge base",
      "Never invents availability, pricing, yields, or guarantees",
      "One-click pause, assign, or human takeover in a shared inbox",
    ],
    previewTitle: "Unified Conversation Inbox",
    previewBadge: "Human Takeover Ready",
    previewItems: [
      {
        label: "Buyer Question Answered From FAQ",
        meta: "Community handover schedule shared accurately",
        status: "AI Replied",
      },
      {
        label: "Qualification Summary Captured",
        meta: "Budget range · Property type · Target timeline",
        status: "Qualified",
      },
      {
        label: "Custom Financing Query Detected",
        meta: "Escalated cleanly to Senior Property Advisor",
        status: "Handed Off",
      },
    ],
    guardrail: "Low-confidence or bespoke questions automatically escalate to humans.",
  },
  {
    id: "book",
    number: "04",
    label: "Book & Measure",
    title: "Fill advisor calendars and track every revenue stage",
    summary:
      "Qualified buyers book directly into your calendar with automated reminders, while leadership sees clear funnel progression from enquiry to meeting.",
    icon: CalendarCheck2,
    bullets: [
      "Timezone-aware calendar booking & automated reminders",
      "Structured conversation summary attached for your advisor",
      "Clear reporting on replies, opt-outs, and confirmed meetings",
    ],
    previewTitle: "Revenue Operations Funnel",
    previewBadge: "End-to-End Attribution",
    previewItems: [
      {
        label: "Advisor Consultation Scheduled",
        meta: "Linked to original reactivation campaign & owner",
        status: "Booked",
      },
      {
        label: "Attendance Reminder Delivered",
        meta: "Reduces no-shows with clear reschedule link",
        status: "Confirmed",
      },
      {
        label: "Pipeline Reporting Reconciled",
        meta: "Transparent definitions & reporting windows",
        status: "Measured",
      },
    ],
    guardrail: "Appointments are tracked transparently — never overstated as closed sales.",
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
  const stage = STAGES[activeIdx];

  return (
    <section
      id="how-it-works"
      className="bg-navy-grid relative overflow-hidden bg-brand-midnight py-20 text-white lg:py-24"
    >
      {/* Subtle brand blue & teal atmospheric glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-[360px] w-[420px] rounded-full bg-brand-blue/16 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[360px] w-[420px] rounded-full bg-brand-teal/16 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1140px] px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-teal/35 bg-brand-teal/12 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-brand-teal-light">
            How It Works
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl">
            Four clear steps from dormant lead to booked meeting.
          </h2>
          <p className="mt-3.5 text-base text-slate-300">
            Simple for your sales team to run. Built with enterprise consent and
            approval guardrails underneath.
          </p>
        </div>

        {/* Clean 4-Stage Horizontal Stepper */}
        <div
          role="tablist"
          aria-label="Leadvertize 4-stage workflow"
          className="mt-11 grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-3"
        >
          {STAGES.map((item, idx) => {
            const Icon = item.icon;
            const selected = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIdx(idx)}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 text-left transition-all sm:p-4 ${
                  selected
                    ? "border-brand-blue bg-brand-deep shadow-[0_14px_30px_-14px_rgba(47,118,246,0.65)] ring-1 ring-brand-blue/40"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.06]"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-colors ${
                    selected
                      ? "bg-logo-gradient text-white"
                      : "bg-white/10 text-brand-teal-light"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.68rem] font-bold uppercase tracking-wider text-brand-teal-light">
                    Step {item.number}
                  </span>
                  <strong className="block truncate text-xs font-bold text-white sm:text-sm">
                    {item.label}
                  </strong>
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Content Panel */}
        <div
          key={stage.id}
          role="tabpanel"
          className="shadow-midnight mt-6 grid grid-cols-1 gap-8 rounded-3xl border border-white/12 bg-brand-deep/85 p-6 backdrop-blur-sm sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10"
        >
          {/* Left Explanation (6 cols) */}
          <div className="lg:col-span-6">
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-teal-light">
              Stage {stage.number} · {stage.label}
            </span>
            <h3 className="mt-2.5 text-2xl font-extrabold leading-tight text-white sm:text-[1.75rem]">
              {stage.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {stage.summary}
            </p>

            <ul className="mt-6 space-y-3">
              {stage.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm text-slate-100"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-teal/20 text-brand-teal-light">
                    <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Preview Card (6 cols) */}
          <div className="rounded-2xl border border-white/12 bg-brand-midnight/90 p-5 sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
              <strong className="font-display text-sm font-extrabold text-white">
                {stage.previewTitle}
              </strong>
              <span className="rounded-full bg-brand-blue/20 px-3 py-1 text-[0.68rem] font-bold text-sky-200 ring-1 ring-brand-blue/40">
                {stage.previewBadge}
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {stage.previewItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-3.5"
                >
                  <div className="min-w-0">
                    <strong className="block text-xs font-bold text-white sm:text-sm">
                      {item.label}
                    </strong>
                    <span className="mt-0.5 block text-xs text-slate-400">
                      {item.meta}
                    </span>
                  </div>
                  <span className="shrink-0 rounded-full bg-brand-teal/15 px-2.5 py-0.5 text-[0.68rem] font-bold text-brand-teal-light ring-1 ring-brand-teal/30">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-xl border border-brand-teal/25 bg-brand-teal/10 px-3.5 py-2.5 text-xs text-teal-100">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-brand-teal-light"
                aria-hidden="true"
              />
              <span>{stage.guardrail}</span>
            </div>
          </div>
        </div>

        {/* Subtle 5-Engine Architecture Pill Strip */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-300">
          <span className="mr-1 font-semibold text-slate-400">
            Powered by 5 connected engines:
          </span>
          {FIVE_ENGINES.map((engine) => (
            <span
              key={engine}
              className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-semibold text-slate-200"
            >
              {engine}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
