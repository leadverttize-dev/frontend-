"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Database,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

interface HeroSectionProps {
  onBookDemo: () => void;
  pilotCohortLabel: string;
}

type DeckScenarioId = "reactivation" | "qualification" | "booking";

interface DeckScenario {
  id: DeckScenarioId;
  label: string;
  shortDesc: string;
  icon: typeof Database;
  statusTag: string;
  metrics: { label: string; value: string; note: string }[];
  bars: { label: string; pct: number; highlight?: boolean }[];
  feed: {
    initials: string;
    title: string;
    subtitle: string;
    badge: string;
    badgeTone: "emerald" | "gold" | "slate";
  }[];
  guardrail: string;
}

const DECK_SCENARIOS: DeckScenario[] = [
  {
    id: "reactivation",
    label: "1. Dormant Recovery",
    shortDesc: "Wake up cold CRM leads",
    icon: Database,
    statusTag: "Batch Approved · Consent Checked",
    metrics: [
      { label: "Dormant Pool", value: "Imported", note: "CRM + CSV normalized" },
      { label: "Eligibility Gate", value: "Verified", note: "Opt-outs suppressed" },
      { label: "Follow-Up Wave", value: "Active", note: "Personalised drafts" },
    ],
    bars: [
      { label: "W1", pct: 24 },
      { label: "W2", pct: 36 },
      { label: "W3", pct: 44 },
      { label: "W4", pct: 58 },
      { label: "W5", pct: 72, highlight: true },
      { label: "W6", pct: 86, highlight: true },
      { label: "W7", pct: 100, highlight: true },
    ],
    feed: [
      {
        initials: "DM",
        title: "Dubai Marina · 2BR Investor Segment",
        subtitle: "90+ day inactive enquiries segmented by budget & tower",
        badge: "Reactivated",
        badgeTone: "emerald",
      },
      {
        initials: "OP",
        title: "Off-Plan Waterfront Follow-Up",
        subtitle: "Personalised message approved by Sales Manager",
        badge: "Approved",
        badgeTone: "gold",
      },
      {
        initials: "RR",
        title: "Warm Reply Surfaced",
        subtitle: "Automation paused instantly · routed to qualification",
        badge: "Replied",
        badgeTone: "emerald",
      },
    ],
    guardrail: "Human approval required before any outbound reactivation batch sends.",
  },
  {
    id: "qualification",
    label: "2. AI Qualification",
    shortDesc: "Answer & qualify buyers",
    icon: MessageSquareText,
    statusTag: "Approved Knowledge Only · Takeover Ready",
    metrics: [
      { label: "Response Window", value: "Prompt", note: "24/7 approved replies" },
      { label: "Intent Capture", value: "Structured", note: "Budget · area · timeline" },
      { label: "Advisor Control", value: "1-Click", note: "Instant human takeover" },
    ],
    bars: [
      { label: "W1", pct: 32 },
      { label: "W2", pct: 45 },
      { label: "W3", pct: 54 },
      { label: "W4", pct: 68, highlight: true },
      { label: "W5", pct: 79, highlight: true },
      { label: "W6", pct: 91, highlight: true },
      { label: "W7", pct: 98, highlight: true },
    ],
    feed: [
      {
        initials: "AI",
        title: "Inbound Buyer Question Answered",
        subtitle: "Replied from verified agency FAQ — zero invented pricing",
        badge: "Verified",
        badgeTone: "emerald",
      },
      {
        initials: "QF",
        title: "Buyer Profile Enriched",
        subtitle: "Captured: 2BR Downtown · Q2 Purchase · Investment",
        badge: "Qualified",
        badgeTone: "gold",
      },
      {
        initials: "HO",
        title: "Unknown Query Escalated",
        subtitle: "Flagged cleanly to Senior Advisor for custom response",
        badge: "Human Review",
        badgeTone: "slate",
      },
    ],
    guardrail: "AI never invents listings, returns, prices, or legal advice.",
  },
  {
    id: "booking",
    label: "3. Booked Handover",
    shortDesc: "Calendar & RevOps sync",
    icon: CalendarCheck2,
    statusTag: "Calendar Synced · Reminders Active",
    metrics: [
      { label: "Appointments", value: "Booked", note: "Timezone-aware slots" },
      { label: "Reminders", value: "Automated", note: "Reduces no-shows" },
      { label: "Attribution", value: "End-to-End", note: "Campaign → meeting" },
    ],
    bars: [
      { label: "W1", pct: 20 },
      { label: "W2", pct: 33 },
      { label: "W3", pct: 48 },
      { label: "W4", pct: 62 },
      { label: "W5", pct: 78, highlight: true },
      { label: "W6", pct: 90, highlight: true },
      { label: "W7", pct: 100, highlight: true },
    ],
    feed: [
      {
        initials: "BK",
        title: "Advisor Consultation Confirmed",
        subtitle: "Calendar invite sent · full conversation summary attached",
        badge: "Booked",
        badgeTone: "emerald",
      },
      {
        initials: "RM",
        title: "Pre-Meeting Reminder Delivered",
        subtitle: "Buyer confirmed attendance 2 hours before viewing call",
        badge: "Confirmed",
        badgeTone: "gold",
      },
      {
        initials: "RO",
        title: "Pipeline Stage Reconciled",
        subtitle: "Logged against original dormant reactivation cohort",
        badge: "Tracked",
        badgeTone: "slate",
      },
    ],
    guardrail: "Clear reporting windows — appointments tracked separately from closed sales.",
  },
];

const BADGE_TONE: Record<"emerald" | "gold" | "slate", string> = {
  emerald: "bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/30",
  gold: "bg-amber-400/15 text-amber-200 ring-1 ring-amber-400/30",
  slate: "bg-white/10 text-slate-200 ring-1 ring-white/15",
};

export function HeroSection({
  onBookDemo,
  pilotCohortLabel,
}: HeroSectionProps) {
  const [activeScenarioId, setActiveScenarioId] =
    useState<DeckScenarioId>("reactivation");
  const scenario =
    DECK_SCENARIOS.find((s) => s.id === activeScenarioId) ?? DECK_SCENARIOS[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-ivory pb-20 pt-10 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="bg-dot-subtle pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_25%,transparent_80%)]"
      />

      {/* Warm subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-emerald-500/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1160px] px-5 sm:px-6">
        {/* Centered Editorial Hero Copy */}
        <div className="mx-auto max-w-[820px] text-center">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2.5 rounded-full border border-stone-line bg-white px-4 py-1.5 text-xs font-semibold text-obsidian shadow-2xs sm:text-[0.8rem]">
            <span
              className="animate-pulse-emerald h-2 w-2 shrink-0 rounded-full bg-emerald-brand"
              aria-hidden="true"
            />
            <span>{pilotCohortLabel}</span>
          </div>

          <h1 className="mt-6 text-[2.55rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-obsidian sm:text-[3.7rem] lg:text-[4.45rem]">
            Turn Missed Real Estate Leads Into{" "}
            <span className="font-serif font-normal italic tracking-normal text-emerald-deep">
              Booked Revenue.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-[39rem] text-base leading-relaxed text-muted sm:text-[1.12rem]">
            Leadvertize is the AI Revenue Operations platform for real estate
            agencies and property developers — connecting{" "}
            <strong className="font-semibold text-obsidian">
              dormant lead reactivation, investor authority, AI qualification,
              and calendar booking
            </strong>{" "}
            in one guardrailed system.
          </p>

          {/* Dual CTA Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onBookDemo}
              className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-obsidian px-7 py-3.5 text-[0.96rem] font-bold text-white shadow-[0_18px_36px_-14px_rgba(11,18,21,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-brand"
            >
              Book Your Live Demo
              <ArrowRight className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            </button>

            <a
              href="#engines"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-stone-line bg-white px-7 py-3.5 text-[0.96rem] font-bold text-obsidian shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-obsidian/30 hover:bg-ivory-deep"
            >
              Explore 5 AI Engines
            </a>
          </div>

          {/* Crisp Proof Pills */}
          <div className="mx-auto mt-9 grid max-w-[660px] grid-cols-3 gap-3 sm:gap-5">
            <div className="rounded-2xl border border-stone-line/90 bg-white/85 px-3 py-3.5 text-center shadow-2xs">
              <div className="font-display text-2xl font-extrabold text-obsidian sm:text-[1.75rem]">
                <AnimatedCounter target={50} />
              </div>
              <p className="mt-1 text-[0.72rem] font-semibold text-muted sm:text-xs">
                Real estate firms worked with
              </p>
            </div>
            <div className="rounded-2xl border border-stone-line/90 bg-white/85 px-3 py-3.5 text-center shadow-2xs">
              <div className="font-display text-2xl font-extrabold text-obsidian sm:text-[1.75rem]">
                <AnimatedCounter target={8} suffix=" yrs" />
              </div>
              <p className="mt-1 text-[0.72rem] font-semibold text-muted sm:text-xs">
                Founder RevOps experience
              </p>
            </div>
            <div className="rounded-2xl border border-stone-line/90 bg-white/85 px-3 py-3.5 text-center shadow-2xs">
              <div className="font-display text-2xl font-extrabold text-obsidian sm:text-[1.75rem]">
                <AnimatedCounter target={5} />
              </div>
              <p className="mt-1 text-[0.72rem] font-semibold text-muted sm:text-xs">
                Connected AI engines
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Dark Obsidian Interactive Command Deck */}
        <div className="mt-12 sm:mt-14">
          <div
            role="region"
            aria-label="Illustrative Leadvertize Revenue Operations Command Deck"
            className="shadow-dark-deck bg-dark-grid relative overflow-hidden rounded-[28px] bg-obsidian p-4 text-white sm:p-6 lg:p-7"
          >
            {/* Subtle top emerald accent hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent"
            />

            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="font-display text-sm font-bold tracking-tight text-white">
                  Leadvertize RevOps Workspace
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[0.72rem] font-bold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {scenario.statusTag}
              </span>
            </div>

            {/* 3-Column Interactive Layout */}
            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[240px_minmax(0,1fr)_minmax(0,1.05fr)]">
              {/* Column 1: Interactive Scenario Switcher */}
              <div
                role="tablist"
                aria-label="Inspect Revenue Operations workflow stage"
                className="flex flex-row gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
              >
                {DECK_SCENARIOS.map((item) => {
                  const Icon = item.icon;
                  const active = item.id === activeScenarioId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveScenarioId(item.id)}
                      className={`flex min-w-[185px] flex-1 cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-left transition-all lg:min-w-0 lg:flex-none ${
                        active
                          ? "border-emerald-400/45 bg-emerald-400/12 text-white shadow-xs"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.06]"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                          active
                            ? "bg-emerald-400 text-obsidian"
                            : "bg-white/10 text-emerald-300"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <strong className="block text-xs font-bold sm:text-[0.82rem]">
                          {item.label}
                        </strong>
                        <span className="mt-0.5 block text-[0.72rem] text-slate-400">
                          {item.shortDesc}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Column 2: Stage KPIs + Momentum Chart */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-obsidian-soft/90 p-4 sm:p-5">
                <div className="grid grid-cols-3 gap-2.5">
                  {scenario.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-white/8 bg-white/[0.03] p-3"
                    >
                      <span className="block text-[0.65rem] font-bold uppercase tracking-[0.08em] text-slate-400">
                        {metric.label}
                      </span>
                      <strong className="mt-1 block font-display text-sm font-extrabold text-white sm:text-base">
                        {metric.value}
                      </strong>
                      <span className="mt-0.5 block text-[0.68rem] text-emerald-300/90">
                        {metric.note}
                      </span>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-200">
                      <TrendingUp className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Weekly pipeline momentum
                    </span>
                    <span className="text-[0.7rem] text-slate-400">
                      Illustrative progression
                    </span>
                  </div>

                  <div className="flex h-[108px] items-end gap-2">
                    {scenario.bars.map((bar) => (
                      <div
                        key={bar.label}
                        className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                      >
                        <div className="flex w-full flex-1 items-end">
                          <span
                            style={{ height: `${bar.pct}%` }}
                            className={`w-full rounded-t-md transition-all duration-500 ${
                              bar.highlight
                                ? "bg-gradient-to-t from-emerald-600 to-emerald-300"
                                : "bg-white/18"
                            }`}
                          />
                        </div>
                        <span className="text-[0.66rem] font-semibold text-slate-400">
                          {bar.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Column 3: Live Activity Feed */}
              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-obsidian-soft/90 p-4 sm:p-5">
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-[0.1em] text-slate-400">
                      Pipeline Events
                    </span>
                    <span className="text-[0.7rem] font-semibold text-emerald-300">
                      Live sync preview
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {scenario.feed.map((row) => (
                      <div
                        key={row.title}
                        className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-3"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 font-display text-[0.7rem] font-extrabold text-emerald-300">
                          {row.initials}
                        </span>
                        <div className="min-w-0 flex-1">
                          <strong className="block truncate text-xs font-bold text-white sm:text-[0.82rem]">
                            {row.title}
                          </strong>
                          <span className="mt-0.5 block text-[0.72rem] leading-snug text-slate-400">
                            {row.subtitle}
                          </span>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[0.66rem] font-bold ${BADGE_TONE[row.badgeTone]}`}
                        >
                          {row.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/8 px-3 py-2 text-[0.73rem] text-emerald-200">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{scenario.guardrail}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Clear PRD-compliant caption + launch geography strip */}
          <div className="mt-4 flex flex-col items-center justify-between gap-2 px-1 text-xs text-muted sm:flex-row">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-brand" aria-hidden="true" />
              Illustrative product concept — showing the workflow Leadvertize is built to deliver.
            </span>
            <span className="font-semibold text-obsidian/80">
              Launching in Dubai, UAE → Expanding to United Kingdom &amp; Pakistan
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
