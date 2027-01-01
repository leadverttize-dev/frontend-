"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Database,
  MessageSquareText,
  ShieldCheck,
} from "lucide-react";

interface HeroSectionProps {
  onBookDemo: () => void;
  pilotCohortLabel: string;
}

type NodeStep = 0 | 1 | 2;

const JOURNEY_NODES = [
  {
    step: 0 as NodeStep,
    dotColor: "bg-brand-blue",
    ringColor: "ring-brand-blue/25",
    tag: "Step 01 · Dormant CRM",
    label: "Cold Lead Revived",
    icon: Database,
    cardTitle: "Marina Residence — Past Enquiry",
    cardMeta: "Inactive 110 days · Consent verified",
    message:
      "“Hi Tariq — you enquired about 2BR waterfront units earlier this year. A new phase with flexible handover terms just opened. Would you like the updated brochure?”",
    statusPill: "Approved Draft Sent",
    statusClass: "bg-brand-blue/10 text-brand-navy",
    outcome: "Re-engaged without buying a single new ad click",
  },
  {
    step: 1 as NodeStep,
    dotColor: "bg-brand-ocean",
    ringColor: "ring-brand-ocean/25",
    tag: "Step 02 · AI Sales Agent",
    label: "Buyer Qualified",
    icon: MessageSquareText,
    cardTitle: "AI Qualification Thread",
    cardMeta: "Approved knowledge only · Human takeover ready",
    message:
      "“Looking for investment — budget AED 2.2M–2.6M, ideally handover within 18 months. Can we speak Thursday morning?”",
    statusPill: "Budget & Timeline Captured",
    statusClass: "bg-brand-ocean/12 text-brand-navy",
    outcome: "Serious buyer separated from casual browsers in minutes",
  },
  {
    step: 2 as NodeStep,
    dotColor: "bg-brand-teal",
    ringColor: "ring-brand-teal/25",
    tag: "Step 03 · Revenue Pipeline",
    label: "Appointment Booked",
    icon: CalendarCheck2,
    cardTitle: "Advisor Call Confirmed",
    cardMeta: "Thu · 11:00 AM GST · Handover brief attached",
    message:
      "Calendar invite synced with Senior Property Advisor, automated reminder scheduled, and full conversation history logged to pipeline.",
    statusPill: "Confirmed on Calendar",
    statusClass: "bg-brand-teal/12 text-[#0C7C78]",
    outcome: "Your sales team steps in ready to close",
  },
];

export function HeroSection({
  onBookDemo,
  pilotCohortLabel,
}: HeroSectionProps) {
  const [activeNode, setActiveNode] = useState<NodeStep>(2);
  const current = JOURNEY_NODES[activeNode];
  const ActiveIcon = current.icon;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[radial-gradient(640px_380px_at_85%_5%,rgba(19,158,155,0.10),transparent_65%),radial-gradient(680px_420px_at_10%_0%,rgba(47,118,246,0.09),transparent_62%),linear-gradient(180deg,#FFFFFF_0%,#F6F9FD_100%)] pb-20 pt-12 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Crisp, uncluttered positioning (6 cols) */}
        <div className="lg:col-span-6">
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-navy shadow-2xs">
            <span
              className="animate-pulse-teal h-2 w-2 shrink-0 rounded-full bg-brand-teal"
              aria-hidden="true"
            />
            <span className="truncate">{pilotCohortLabel}</span>
          </div>

          <h1 className="mt-6 text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.032em] text-ink sm:text-[3.25rem] lg:text-[3.65rem]">
            Turn Missed Leads Into{" "}
            <span className="text-logo-gradient">Booked Revenue.</span>
          </h1>

          <p className="mt-5 max-w-[32rem] text-base leading-[1.7] text-muted sm:text-[1.1rem]">
            AI-powered Revenue Operations for real estate agencies and property
            developers. Wake up dormant CRM databases, qualify buyers
            automatically, and hand confirmed meetings straight to your sales
            team.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onBookDemo}
              className="bg-logo-cta inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-2xl px-7 py-3.5 text-[0.96rem] font-bold text-white shadow-[0_16px_32px_-12px_rgba(47,118,246,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_38px_-12px_rgba(47,118,246,0.75)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#how-it-works"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-line bg-white px-6 py-3.5 text-[0.96rem] font-bold text-brand-navy transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/50 hover:shadow-card"
            >
              See How It Works
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line/80 pt-6 text-xs font-semibold text-muted sm:text-[0.82rem]">
            <span className="inline-flex items-center gap-1.5 text-ink">
              <CheckCircle2 className="h-4 w-4 text-brand-teal" aria-hidden="true" />
              Human-approved outreach
            </span>
            <span className="inline-flex items-center gap-1.5 text-ink">
              <CheckCircle2 className="h-4 w-4 text-brand-teal" aria-hidden="true" />
              Built from 50 real estate teams
            </span>
            <span className="inline-flex items-center gap-1.5 text-ink">
              <CheckCircle2 className="h-4 w-4 text-brand-teal" aria-hidden="true" />
              Dubai · UK · Pakistan
            </span>
          </div>
        </div>

        {/* Right: Original 3-Node Lead-to-Revenue Interactive Visual (6 cols) */}
        <div className="lg:col-span-6">
          <div className="shadow-soft rounded-[28px] border border-line bg-white p-5 sm:p-7">
            {/* Header */}
            <div className="flex items-center justify-between gap-3 pb-5">
              <div>
                <span className="text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-brand-teal">
                  Interactive Preview
                </span>
                <h2 className="mt-0.5 text-lg font-extrabold text-ink">
                  Watch one dormant lead become a meeting
                </h2>
              </div>
              <span className="hidden rounded-full bg-mist px-3 py-1 text-[0.72rem] font-bold text-brand-navy ring-1 ring-line sm:inline-block">
                Click a stage
              </span>
            </div>

            {/* 3 Rising Logo-Inspired Interactive Nodes */}
            <div
              role="tablist"
              aria-label="Lead recovery journey stages"
              className="relative grid grid-cols-3 gap-2.5 sm:gap-3"
            >
              {/* Connecting logo-gradient line behind nodes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[16%] right-[16%] top-5 h-[3px] rounded-full bg-gradient-to-r from-brand-blue via-brand-ocean to-brand-teal opacity-35"
              />

              {JOURNEY_NODES.map((node) => {
                const isSelected = node.step === activeNode;
                return (
                  <button
                    key={node.label}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveNode(node.step)}
                    className={`relative z-10 flex cursor-pointer flex-col items-center rounded-2xl border p-3 text-center transition-all duration-200 ${
                      isSelected
                        ? "border-brand-blue/50 bg-mist shadow-xs ring-2 ring-brand-blue/15"
                        : "border-transparent bg-white hover:border-line hover:bg-mist/60"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-extrabold text-white transition-transform ${node.dotColor} ${
                        isSelected ? `scale-110 ring-4 ${node.ringColor}` : "opacity-80"
                      }`}
                    >
                      0{node.step + 1}
                    </span>
                    <span
                      className={`mt-2.5 text-xs font-bold leading-tight ${
                        isSelected ? "text-brand-navy" : "text-muted"
                      }`}
                    >
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Focused Stage Detail Card (Zero clutter!) */}
            <div
              key={current.step}
              role="tabpanel"
              className="mt-5 rounded-2xl border border-line bg-mist p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-brand-blue shadow-2xs ring-1 ring-line">
                    <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <strong className="block text-sm font-extrabold text-ink">
                      {current.cardTitle}
                    </strong>
                    <span className="block text-xs text-muted">
                      {current.cardMeta}
                    </span>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[0.7rem] font-extrabold ${current.statusClass}`}
                >
                  {current.statusPill}
                </span>
              </div>

              <p className="mt-4 rounded-xl border border-line/80 bg-white p-4 text-sm leading-relaxed text-ink">
                {current.message}
              </p>

              <div className="mt-3.5 flex items-center justify-between gap-2 text-xs font-semibold text-brand-navy">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-brand-teal" aria-hidden="true" />
                  {current.outcome}
                </span>
              </div>
            </div>

            <p className="mt-4 text-center text-[0.74rem] text-muted">
              Illustrative concept of the Leadvertize revenue workflow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
