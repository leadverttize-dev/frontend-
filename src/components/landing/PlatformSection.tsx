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
    previewBadge: "Takeover Ready",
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
    previewBadge: "Full Attribution",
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
      className="bg-carbon-grid relative bg-carbon py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-bright">
            How It Works
          </span>
          <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl">
            Four clear steps from dormant lead to booked meeting.
          </h2>
          <p className="mt-3.5 text-base text-slate-400">
            Simple for your sales team to run. Built with consent and approval
            guardrails underneath.
          </p>
        </div>

        {/* Crisp 4-Stage Stepper */}
        <div
          role="tablist"
          aria-label="Leadvertize 4-stage workflow"
          className="mt-10 grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-3"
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
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-left transition-all sm:p-4 ${
                  selected
                    ? "border-white/25 bg-white/[0.08] text-white"
                    : "border-white/10 bg-transparent text-slate-400 hover:border-white/20 hover:bg-white/[0.03] hover:text-slate-200"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                    selected
                      ? "bg-cobalt text-white"
                      : "bg-white/8 text-slate-400"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.66rem] font-semibold uppercase tracking-wider text-slate-400">
                    Step {item.number}
                  </span>
                  <strong className="block truncate text-xs font-semibold text-white sm:text-sm">
                    {item.label}
                  </strong>
                </span>
              </button>
            );
          })}
        </div>

        {/* Stage Detail Surface */}
        <div
          key={stage.id}
          role="tabpanel"
          className="mt-5 grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-carbon-soft p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10"
        >
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-bright">
              Stage {stage.number} · {stage.label}
            </span>
            <h3 className="mt-2.5 text-2xl font-bold leading-tight text-white sm:text-[1.7rem]">
              {stage.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              {stage.summary}
            </p>

            <ul className="mt-6 space-y-3">
              {stage.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm text-slate-200"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/20 text-teal-bright">
                    <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-carbon p-5 sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
              <strong className="font-display text-sm font-bold text-white">
                {stage.previewTitle}
              </strong>
              <span className="rounded-md border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[0.68rem] font-semibold text-slate-300">
                {stage.previewBadge}
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {stage.previewItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-3 rounded-lg border border-white/8 bg-white/[0.02] p-3.5"
                >
                  <div className="min-w-0">
                    <strong className="block text-xs font-semibold text-white sm:text-sm">
                      {item.label}
                    </strong>
                    <span className="mt-0.5 block text-xs text-slate-400">
                      {item.meta}
                    </span>
                  </div>
                  <span className="shrink-0 rounded-full bg-teal/15 px-2.5 py-0.5 text-[0.68rem] font-semibold text-teal-bright">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-slate-300">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-teal-bright"
                aria-hidden="true"
              />
              <span>{stage.guardrail}</span>
            </div>
          </div>
        </div>

        {/* Quiet 5-Engine Architecture Strip */}
        <div className="mt-7 flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span className="mr-1 font-medium text-slate-500">
            5 connected engines:
          </span>
          {FIVE_ENGINES.map((engine) => (
            <span
              key={engine}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-medium text-slate-300"
            >
              {engine}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
