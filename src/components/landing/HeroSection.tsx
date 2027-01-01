"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CalendarCheck2,
  Check,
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
    dotBg: "bg-cobalt",
    label: "Cold Lead Revived",
    icon: Database,
    cardTitle: "Marina Residence — Past Enquiry",
    cardMeta: "Inactive 110 days · Consent verified",
    message:
      "“Hi Tariq — you enquired about 2BR waterfront units earlier this year. A new phase with flexible handover terms just opened. Would you like the updated brochure?”",
    statusPill: "Approved Draft Sent",
    outcome: "Re-engaged without buying a single new ad click",
  },
  {
    step: 1 as NodeStep,
    dotBg: "bg-ocean",
    label: "Buyer Qualified",
    icon: MessageSquareText,
    cardTitle: "AI Qualification Thread",
    cardMeta: "Approved knowledge only · Human takeover ready",
    message:
      "“Looking for investment — budget AED 2.2M–2.6M, ideally handover within 18 months. Can we speak Thursday morning?”",
    statusPill: "Budget & Timeline Captured",
    outcome: "Serious buyer separated from casual browsers in minutes",
  },
  {
    step: 2 as NodeStep,
    dotBg: "bg-teal",
    label: "Appointment Booked",
    icon: CalendarCheck2,
    cardTitle: "Advisor Call Confirmed",
    cardMeta: "Thu · 11:00 AM GST · Handover brief attached",
    message:
      "Calendar invite synced with Senior Property Advisor, automated reminder scheduled, and full conversation history logged to pipeline.",
    statusPill: "Confirmed on Calendar",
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
      className="relative overflow-hidden border-b border-hairline bg-white pb-20 pt-14 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      {/* Whisper-subtle monochrome architectural grid */}
      <div
        aria-hidden="true"
        className="bg-subtle-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_0%,#000_20%,transparent_75%)]"
      />

      <div className="relative mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-14 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Crisp Monochrome Copy (6 cols) */}
        <div className="lg:col-span-6">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-slate-body">
            <span
              className="animate-pulse-dot h-2 w-2 shrink-0 rounded-full bg-teal"
              aria-hidden="true"
            />
            <span className="truncate">{pilotCohortLabel}</span>
          </div>

          <h1 className="mt-6 text-[2.45rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-carbon sm:text-[3.25rem] lg:text-[3.65rem]">
            Turn missed real estate leads into{" "}
            <span className="text-cobalt">booked revenue.</span>
          </h1>

          <p className="mt-5 max-w-[31rem] text-base leading-[1.7] text-slate-body sm:text-[1.06rem]">
            AI-powered Revenue Operations for real estate agencies and property
            developers. Wake up dormant CRM databases, qualify buyers from
            approved facts, and put confirmed meetings on your team’s calendar.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBookDemo}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-carbon px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-carbon-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#how-it-works"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-hairline bg-white px-6 py-3 text-sm font-semibold text-carbon transition-colors hover:bg-surface"
            >
              See How It Works
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-hairline pt-6 text-xs font-medium text-slate-body">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              Human-approved outreach
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              Built from 50 real estate firms
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              Dubai · UK · Pakistan
            </span>
          </div>
        </div>

        {/* Right Column: Clean Interactive 3-Node Journey Card (6 cols) */}
        <div className="lg:col-span-6">
          <div className="shadow-crisp rounded-2xl border border-hairline bg-white p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3 pb-5">
              <div>
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-slate-subtle">
                  Interactive Preview
                </span>
                <h2 className="mt-0.5 text-base font-bold text-carbon">
                  From dormant lead to confirmed meeting
                </h2>
              </div>
              <span className="hidden rounded-md border border-hairline bg-surface px-2.5 py-1 text-[0.7rem] font-medium text-slate-body sm:inline-block">
                Select a stage
              </span>
            </div>

            {/* 3 Rising Logo-Color Precision Nodes */}
            <div
              role="tablist"
              aria-label="Lead recovery stages"
              className="relative grid grid-cols-3 gap-2"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[16%] right-[16%] top-[27px] h-px bg-hairline"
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
                    className={`relative z-10 flex cursor-pointer flex-col items-center rounded-xl border p-3 text-center transition-all ${
                      isSelected
                        ? "border-carbon/20 bg-surface shadow-2xs"
                        : "border-transparent bg-white hover:bg-surface/60"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-[0.7rem] font-bold text-white transition-transform ${
                        node.dotBg
                      } ${isSelected ? "scale-105" : "opacity-55"}`}
                    >
                      {node.step + 1}
                    </span>
                    <span
                      className={`mt-2 text-xs font-semibold leading-tight ${
                        isSelected ? "text-carbon" : "text-slate-subtle"
                      }`}
                    >
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Minimal, Ultra-Clean Preview Surface */}
            <div
              key={current.step}
              role="tabpanel"
              className="mt-5 rounded-xl border border-hairline bg-surface p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-hairline bg-white text-carbon">
                    <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <strong className="block text-sm font-bold text-carbon">
                      {current.cardTitle}
                    </strong>
                    <span className="block text-xs text-slate-subtle">
                      {current.cardMeta}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-2.5 py-1 text-[0.7rem] font-semibold text-carbon">
                  <span className={`h-1.5 w-1.5 rounded-full ${current.dotBg}`} />
                  {current.statusPill}
                </span>
              </div>

              <p className="mt-4 rounded-lg border border-hairline bg-white p-3.5 text-sm leading-relaxed text-carbon/90">
                {current.message}
              </p>

              <div className="mt-3.5 flex items-center gap-1.5 text-xs font-medium text-slate-body">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
                <span>{current.outcome}</span>
              </div>
            </div>

            <p className="mt-3.5 text-center text-[0.72rem] text-slate-subtle">
              Illustrative product concept — showing the Leadvertize revenue workflow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
