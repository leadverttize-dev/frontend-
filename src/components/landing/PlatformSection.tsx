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
    title: "Clean spreadsheets into eligible buyer segments",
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
    label: "Draft & Approve",
    title: "Launch personalised campaigns your team signs off first",
    summary:
      "AI drafts contextual follow-ups grounded in your approved business knowledge and each lead’s history — waiting for human approval before sending.",
    icon: Send,
    bullets: [
      "Personalised outreach tailored to past property interest",
      "Mandatory manager review and approval before campaign launch",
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
    label: "Qualify & Handoff",
    title: "Answer enquiries promptly with instant human takeover",
    summary:
      "When a prospect replies, the AI Sales Agent captures location, budget, and timeline using only approved facts — or escalates straight to your advisor.",
    icon: MessageSquareText,
    bullets: [
      "Replies strictly from your verified agency knowledge base",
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
  {
    num: "01",
    name: "Lead Reactivation",
    desc: "Wake up dormant CRM & CSV databases with consent-gated campaigns.",
  },
  {
    num: "02",
    name: "Authority & Content",
    desc: "Publish investor education shaped around your brokerage persona.",
  },
  {
    num: "03",
    name: "Prospecting & Outreach",
    desc: "Reach relevant buyers and route warm replies directly into pipeline.",
  },
  {
    num: "04",
    name: "AI Sales Agent",
    desc: "Qualify enquiries from approved facts with instant human takeover.",
  },
  {
    num: "05",
    name: "Revenue Operations",
    desc: "Monitor delivery, replies, and booked consultations in one view.",
  },
];

export function PlatformSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const stage = STAGES[activeIdx];

  return (
    <>
      {/* Clean Light 4-Step Interactive Walkthrough */}
      <section
        id="how-it-works"
        className="border-t border-line bg-surface px-5 py-20 sm:px-7 md:py-28"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[660px] text-center">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-coral-deep">
              How It Works
            </span>
            <h2 className="font-heading mt-3 text-[28px] font-bold leading-[1.1] tracking-tight text-petrol md:text-[40px] lg:text-[44px]">
              From cold CRM list to booked consultation.
            </h2>
            <p className="mt-3.5 text-base text-petrol-muted">
              Four disciplined steps designed for human oversight and clean
              advisor handoffs.
            </p>
          </div>

          {/* Minimal Hairline 4-Step Selector */}
          <div
            role="tablist"
            aria-label="Leadvertize 4-stage workflow"
            className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4"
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
                  className={`flex cursor-pointer flex-col rounded-xl border p-4 text-left transition-all ${
                    selected
                      ? "border-petrol bg-white shadow-card-clean dark:border-lime/55 dark:bg-card"
                      : "border-line bg-white/60 text-petrol-muted hover:border-petrol/25 hover:bg-white dark:bg-card/60 dark:hover:bg-card"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold ${
                        selected ? "text-coral-deep" : "text-petrol-subtle"
                      }`}
                    >
                      {item.number}
                    </span>
                    <Icon
                      className={`h-4 w-4 ${
                        selected ? "text-petrol" : "text-petrol-subtle"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <strong className="font-heading mt-3 block text-sm font-bold text-petrol sm:text-[0.95rem]">
                    {item.label}
                  </strong>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail Card */}
          <div
            key={stage.id}
            role="tabpanel"
            className="shadow-window mt-5 grid grid-cols-1 gap-8 rounded-2xl border border-line bg-white p-6 sm:p-8 dark:bg-card lg:grid-cols-12 lg:items-center lg:p-10"
          >
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-coral-deep">
                Step {stage.number} · {stage.label}
              </span>
              <h3 className="font-heading mt-2.5 text-2xl font-bold leading-tight text-petrol sm:text-[1.75rem]">
                {stage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-petrol-muted sm:text-base">
                {stage.summary}
              </p>

              <ul className="mt-6 space-y-3">
                {stage.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-petrol"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime-soft text-petrol dark:text-lime">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-line bg-surface p-5 sm:p-6 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3.5">
                <strong className="font-heading text-sm font-bold text-petrol">
                  {stage.previewTitle}
                </strong>
                <span className="rounded-md bg-white px-2.5 py-0.5 text-[0.7rem] font-semibold text-petrol ring-1 ring-line dark:bg-card">
                  {stage.previewBadge}
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {stage.previewItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start justify-between gap-3 rounded-lg border border-line bg-white p-3.5 dark:bg-card"
                  >
                    <div className="min-w-0">
                      <strong className="block text-xs font-semibold text-petrol sm:text-sm">
                        {item.label}
                      </strong>
                      <span className="mt-0.5 block text-xs text-petrol-muted">
                        {item.meta}
                      </span>
                    </div>
                    <span className="shrink-0 rounded-full bg-lime-soft px-2.5 py-0.5 text-[0.68rem] font-semibold text-petrol dark:text-lime">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-lg bg-aqua-wash px-3.5 py-2.5 text-xs font-medium text-petrol">
                <ShieldCheck className="h-4 w-4 shrink-0 text-petrol" aria-hidden="true" />
                <span>{stage.guardrail}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TezAds-inspired Dark 60px-Grid Contrast Band: 5 Connected Engines */}
      <section className="bg-dark-grid-60 border-y border-white/8 bg-petrol-fixed px-5 py-16 text-white sm:px-7 md:py-22">
        <div className="mx-auto max-w-[1120px]">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-lime">
                Platform Architecture
              </span>
              <h2 className="font-heading mt-2.5 text-2xl font-bold tracking-tight text-white md:text-[34px]">
                Five connected engines. One system.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-white/65">
              Instead of stitching together five separate subscriptions, every
              stage shares one clean lead record.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FIVE_ENGINES.map((engine) => (
              <div
                key={engine.num}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-lime/35 hover:bg-white/[0.05]"
              >
                <span className="font-heading text-xs font-bold text-lime">
                  {engine.num}
                </span>
                <h3 className="font-heading mt-2 text-base font-bold text-white">
                  {engine.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/65">
                  {engine.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
