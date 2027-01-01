"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Database,
  Inbox,
  ShieldCheck,
} from "lucide-react";

interface HeroSectionProps {
  onBookDemo: () => void;
  pilotCohortLabel: string;
}

type ScreenTab = "reactivation" | "inbox" | "calendar";

const WORKSPACE_TABS: {
  id: ScreenTab;
  label: string;
  icon: typeof Database;
  heading: string;
  badge: string;
  rows: {
    name: string;
    context: string;
    stage: string;
    status: string;
    highlight?: "lime" | "coral" | "neutral";
  }[];
  sideTitle: string;
  sideBody: string;
  sideNote: string;
}[] = [
  {
    id: "reactivation",
    label: "Dormant Leads",
    icon: Database,
    heading: "Eligible reactivation queue",
    badge: "Consent verified · Manager approval",
    rows: [
      {
        name: "Tariq Al-Mansoori",
        context: "Dubai Marina · 2BR Waterfront · 114d inactive",
        stage: "Wave 02",
        status: "Approved",
        highlight: "lime",
      },
      {
        name: "Elena K.",
        context: "Downtown Dubai · Off-plan Investor · 86d inactive",
        stage: "Wave 02",
        status: "Draft Ready",
        highlight: "neutral",
      },
      {
        name: "Faisal R.",
        context: "Palm Jumeirah · Penthouse Enquiry · 140d inactive",
        stage: "Wave 02",
        status: "Replied",
        highlight: "coral",
      },
    ],
    sideTitle: "Approval-gated outreach",
    sideBody:
      "“Hi Tariq — you enquired about 2BR waterfront units earlier this year. A new phase with flexible handover terms just opened. Would you like the updated brochure?”",
    sideNote: "Suppression list & quiet-hour rules enforced before send.",
  },
  {
    id: "inbox",
    label: "AI Sales Inbox",
    icon: Inbox,
    heading: "Active buyer conversations",
    badge: "Approved knowledge only · 1-click takeover",
    rows: [
      {
        name: "Tariq Al-Mansoori",
        context: "“Looking for investment — budget AED 2.2M–2.6M.”",
        stage: "AI Qualifying",
        status: "Qualified",
        highlight: "lime",
      },
      {
        name: "Nadia S.",
        context: "“Can you share expected handover & service fees?”",
        stage: "FAQ Replied",
        status: "AI Active",
        highlight: "neutral",
      },
      {
        name: "James W.",
        context: "“Need custom developer payment plan terms.”",
        stage: "Escalated",
        status: "Advisor Assigned",
        highlight: "coral",
      },
    ],
    sideTitle: "Human-in-the-loop inbox",
    sideBody:
      "AI answers strictly from verified agency documents — capturing budget, unit preference, and timeline, then escalating complex negotiations directly to your advisor.",
    sideNote: "Never invents availability, pricing, yields, or guarantees.",
  },
  {
    id: "calendar",
    label: "Booked Meetings",
    icon: CalendarCheck2,
    heading: "Confirmed advisor consultations",
    badge: "Calendar synced · Reminders active",
    rows: [
      {
        name: "Tariq Al-Mansoori",
        context: "Thu · 11:00 AM GST · Assigned to Senior Advisor",
        stage: "Marina Team",
        status: "Confirmed",
        highlight: "lime",
      },
      {
        name: "Faisal R.",
        context: "Thu · 3:30 PM GST · Full conversation brief attached",
        stage: "Luxury Desk",
        status: "Reminder Sent",
        highlight: "neutral",
      },
      {
        name: "Sarah M.",
        context: "Fri · 10:00 AM GMT · UK Investor Consultation",
        stage: "Cross-Border",
        status: "Booked",
        highlight: "lime",
      },
    ],
    sideTitle: "Structured handover brief",
    sideBody:
      "Every booked appointment includes full conversation history, budget range, preferred community, and originating reactivation campaign — ready before the call starts.",
    sideNote: "Tracked transparently inside Revenue Operations reporting.",
  },
];

export function HeroSection({
  onBookDemo,
  pilotCohortLabel,
}: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<ScreenTab>("reactivation");
  const current =
    WORKSPACE_TABS.find((t) => t.id === activeTab) ?? WORKSPACE_TABS[0];

  return (
    <>
      {/* Centered TezAds-inspired Editorial Hero */}
      <section
        id="top"
        className="bg-hero-aura relative overflow-hidden px-5 pb-16 pt-28 sm:px-7 md:pb-24 md:pt-36"
      >
        <div className="mx-auto max-w-[1040px]">
          <div className="mx-auto max-w-[780px] text-center">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-xs font-semibold text-petrol-muted shadow-2xs">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-coral"
                aria-hidden="true"
              />
              <span className="truncate">{pilotCohortLabel}</span>
            </div>

            <h1 className="font-heading mt-6 text-balance text-[38px] font-bold leading-[1.18] tracking-[-1.5px] text-petrol md:text-[56px] md:tracking-[-2.2px] lg:text-[64px]">
              <span className="block pb-1.5 sm:pb-2">Stop losing cold leads.</span>
              <span className="inline-block">
                <em className="hero-highlight not-italic">
                  Start booking revenue
                </em>
                .
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-[600px] text-base leading-[1.7] text-petrol-muted sm:text-[1.12rem]">
              AI-powered Revenue Operations for real estate agencies and
              property developers. Reactivate dormant CRM databases, qualify
              buyers with approved knowledge, and fill advisor calendars.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-petrol-fixed px-7 py-3 text-sm font-semibold text-white shadow-card-clean transition-all hover:-translate-y-0.5 hover:bg-petrol-fixed-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral dark:bg-lime dark:text-petrol-fixed dark:hover:bg-lime/90"
              >
                Book a Demo
                <ArrowRight
                  className="h-4 w-4 text-lime dark:text-petrol-fixed"
                  aria-hidden="true"
                />
              </button>

              <a
                href="#product"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-line bg-card px-6 py-3 text-sm font-semibold text-petrol shadow-2xs transition-all hover:-translate-y-0.5 hover:border-petrol/25"
              >
                See the Workspace
              </a>
            </div>
          </div>

          {/* Clean, Sophisticated Product Workspace Showcase ("One screen.") */}
          <div id="product" className="mt-14 scroll-mt-24 md:mt-16">
            <div
              role="region"
              aria-label="Illustrative Leadvertize Revenue Operations Workspace"
              className="shadow-window overflow-hidden rounded-2xl border border-line bg-card"
            >
              {/* Minimal Application Window Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-aqua-wash px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-line" />
                    <span className="h-2.5 w-2.5 rounded-full bg-line" />
                    <span className="h-2.5 w-2.5 rounded-full bg-line" />
                  </div>
                  <span className="ml-1 text-xs font-semibold text-petrol-muted">
                    app.leadvertize.com / workspace
                  </span>
                </div>

                {/* Clean Segmented Tab Switcher inside Workspace */}
                <div
                  role="tablist"
                  aria-label="Workspace views"
                  className="inline-flex rounded-lg border border-line bg-inner p-0.5 text-xs font-semibold"
                >
                  {WORKSPACE_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors ${
                          active
                            ? "bg-petrol-fixed text-white dark:bg-lime dark:text-petrol-fixed"
                            : "text-petrol-muted hover:text-petrol"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Workspace Body: Clean 2-Column Split */}
              <div
                key={current.id}
                role="tabpanel"
                className="grid grid-cols-1 divide-y divide-line lg:grid-cols-12 lg:divide-x lg:divide-y-0"
              >
                {/* Left Table Area (7 cols) */}
                <div className="p-5 sm:p-6 lg:col-span-7">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-heading text-base font-bold text-petrol sm:text-lg">
                      {current.heading}
                    </h2>
                    <span className="rounded-md bg-inner px-2.5 py-1 text-[0.7rem] font-semibold text-petrol-muted ring-1 ring-line">
                      {current.badge}
                    </span>
                  </div>

                  <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-inner">
                    {current.rows.map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-card/55"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <strong className="truncate text-sm font-semibold text-petrol">
                              {row.name}
                            </strong>
                            <span className="hidden text-[0.7rem] font-medium text-petrol-subtle sm:inline">
                              · {row.stage}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-petrol-muted">
                            {row.context}
                          </p>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[0.7rem] font-semibold ${
                            row.highlight === "lime"
                              ? "bg-lime-soft text-petrol dark:text-lime"
                              : row.highlight === "coral"
                                ? "bg-coral/12 text-coral-deep"
                                : "bg-surface text-petrol-muted ring-1 ring-line"
                          }`}
                        >
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Context Inspector (5 cols) */}
                <div className="flex flex-col justify-between bg-card p-5 sm:p-6 lg:col-span-5">
                  <div>
                    <span className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-coral-deep">
                      Active Guardrail View
                    </span>
                    <h3 className="font-heading mt-1.5 text-base font-bold text-petrol">
                      {current.sideTitle}
                    </h3>
                    <p className="mt-3 rounded-xl border border-line bg-inner p-4 text-sm leading-relaxed text-petrol/90">
                      {current.sideBody}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-xs font-medium text-petrol-muted">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-petrol"
                      aria-hidden="true"
                    />
                    <span>{current.sideNote}</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-3.5 text-center text-xs text-petrol-subtle">
              Illustrative product preview — designed for real estate agencies and property developers.
            </p>
          </div>
        </div>
      </section>

      {/* Clean TezAds-style Trust Strip */}
      <div className="border-y border-line bg-surface py-9">
        <div className="mx-auto grid max-w-[1040px] grid-cols-2 gap-6 px-5 text-center sm:px-7 md:grid-cols-4">
          <div>
            <strong className="font-heading block text-2xl font-bold text-petrol sm:text-[1.7rem]">
              50
            </strong>
            <span className="mt-1 block text-xs font-medium text-petrol-muted">
              Real estate firms worked with
            </span>
          </div>
          <div>
            <strong className="font-heading block text-2xl font-bold text-petrol sm:text-[1.7rem]">
              8 years
            </strong>
            <span className="mt-1 block text-xs font-medium text-petrol-muted">
              Founder RevOps experience
            </span>
          </div>
          <div>
            <strong className="font-heading block text-2xl font-bold text-petrol sm:text-[1.7rem]">
              5 engines
            </strong>
            <span className="mt-1 block text-xs font-medium text-petrol-muted">
              Unified in one platform
            </span>
          </div>
          <div>
            <strong className="font-heading inline-flex items-center justify-center gap-1.5 text-xl font-bold text-petrol sm:text-[1.5rem]">
              <CheckCircle2 className="h-4 w-4 text-coral" aria-hidden="true" />
              Dubai Pilot
            </strong>
            <span className="mt-1 block text-xs font-medium text-petrol-muted">
              Expanding to UK &amp; Pakistan
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
