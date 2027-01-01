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
    <section id="how-it-works" className="bg-aqua py-10 lg:py-16">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
        <div className="shadow-petrol rounded-[32px] bg-petrol p-7 text-white sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-lime px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-petrol">
                How It Works
              </span>
              <h2 className="font-heading mt-4 text-3xl font-bold leading-[1.08] text-white sm:text-4xl">
                Four clear steps from dormant lead to booked meeting.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-aqua/80">
              Simple for your team to run. Built with strict consent and human
              approval guardrails underneath.
            </p>
          </div>

          {/* 4 Interactive Stage Pills */}
          <div
            role="tablist"
            aria-label="Leadvertize 4-stage workflow"
            className="mt-9 grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-3"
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
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-3.5 text-left transition-all sm:p-4 ${
                    selected
                      ? "border-lime bg-lime text-petrol"
                      : "border-white/10 bg-petrol-soft text-white hover:border-white/25"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      selected
                        ? "bg-petrol text-lime"
                        : "bg-white/10 text-lime"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block text-[0.66rem] font-extrabold uppercase tracking-wider ${
                        selected ? "text-petrol/70" : "text-lime"
                      }`}
                    >
                      Step {item.number}
                    </span>
                    <strong className="font-heading block truncate text-xs font-bold sm:text-sm">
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
            className="mt-5 grid grid-cols-1 gap-8 rounded-[26px] bg-petrol-soft p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-6">
              <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-lime">
                Stage {stage.number} · {stage.label}
              </span>
              <h3 className="font-heading mt-2.5 text-2xl font-bold leading-tight text-white sm:text-[1.75rem]">
                {stage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-aqua/85 sm:text-base">
                {stage.summary}
              </p>

              <ul className="mt-6 space-y-3">
                {stage.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm text-white/95"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-petrol">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-petrol p-5 sm:p-6 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                <strong className="font-heading text-sm font-bold text-white">
                  {stage.previewTitle}
                </strong>
                <span className="rounded-full bg-coral px-3 py-0.5 text-[0.68rem] font-extrabold text-petrol">
                  {stage.previewBadge}
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {stage.previewItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start justify-between gap-3 rounded-xl bg-petrol-card p-3.5"
                  >
                    <div className="min-w-0">
                      <strong className="block text-xs font-bold text-white sm:text-sm">
                        {item.label}
                      </strong>
                      <span className="mt-0.5 block text-xs text-aqua/75">
                        {item.meta}
                      </span>
                    </div>
                    <span className="shrink-0 rounded-full bg-lime/18 px-2.5 py-0.5 text-[0.68rem] font-bold text-lime">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl border border-lime/25 bg-lime/10 px-3.5 py-2.5 text-xs font-medium text-lime">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{stage.guardrail}</span>
              </div>
            </div>
          </div>

          {/* 5 Engines Bar */}
          <div className="mt-7 flex flex-wrap items-center gap-2 text-xs text-aqua/80">
            <span className="mr-1 font-bold text-white">
              Powered by 5 connected engines:
            </span>
            {FIVE_ENGINES.map((engine) => (
              <span
                key={engine}
                className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-semibold text-white"
              >
                {engine}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
