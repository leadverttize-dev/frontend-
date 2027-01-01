"use client";

import React, { useState } from "react";
import { ArrowRight, BarChart3, Bot, Database } from "lucide-react";

const PILLARS = [
  {
    icon: Database,
    title: "Recover dormant CRM leads",
    description:
      "Import past portal, ad, and spreadsheet enquiries, verify eligibility, and re-engage buyers you already paid to acquire.",
  },
  {
    icon: Bot,
    title: "Qualify buyers in minutes",
    description:
      "Guardrailed AI answers from your approved property facts, captures budget and timeline, and hands off to your human team anytime.",
  },
  {
    icon: BarChart3,
    title: "Measure real revenue stages",
    description:
      "Replace disconnected spreadsheets and chat threads with one Revenue Operations view from reactivation to confirmed calendar booking.",
  },
];

const COMPARISON = {
  before: {
    eyebrow: "Typical Agency Today",
    headline: "High portal spend, cold databases, slow replies",
    points: [
      "Past leads sit untouched in CRMs and spreadsheets",
      "Busy sales agents reply once, late, or forget to follow up",
      "Marketing, inbox, and calendars never share context",
    ],
  },
  after: {
    eyebrow: "With Leadvertize",
    headline: "One connected revenue system working continuously",
    points: [
      "Dormant leads segmented and reactivated with human approval",
      "Prompt AI qualification grounded solely in approved company facts",
      "Confirmed meetings synced to calendars with full handover notes",
    ],
  },
};

export function ValueSection() {
  const [view, setView] = useState<"before" | "after">("after");
  const active = COMPARISON[view];

  return (
    <section id="why" className="bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">
            Why Leadvertize
          </span>
          <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] text-carbon sm:text-4xl">
            Stop letting paid enquiries go cold in your CRM.
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-slate-body">
            Built for high-value real estate sales cycles that require steady,
            accurate follow-up.
          </p>
        </div>

        {/* 3 Crisp Monochrome Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="shadow-card-clean rounded-2xl border border-hairline bg-white p-7 transition-all duration-200 hover:border-carbon/20"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-surface text-carbon">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-carbon">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-body">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Clean Before / After Comparison Strip */}
        <div className="shadow-card-clean mt-8 rounded-2xl border border-hairline bg-white p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-subtle">
                {active.eyebrow}
              </span>
              <h3 className="mt-1 text-xl font-bold text-carbon">
                {active.headline}
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Compare before and after Leadvertize"
              className="inline-flex rounded-lg border border-hairline bg-surface p-1 text-xs font-semibold"
            >
              <button
                type="button"
                role="tab"
                aria-selected={view === "before"}
                onClick={() => setView("before")}
                className={`cursor-pointer rounded-md px-3.5 py-1.5 transition-colors ${
                  view === "before"
                    ? "bg-white text-carbon shadow-2xs ring-1 ring-hairline"
                    : "text-slate-body hover:text-carbon"
                }`}
              >
                Today (Manual)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === "after"}
                onClick={() => setView("after")}
                className={`cursor-pointer rounded-md px-3.5 py-1.5 transition-colors ${
                  view === "after"
                    ? "bg-carbon text-white shadow-2xs"
                    : "text-slate-body hover:text-carbon"
                }`}
              >
                With Leadvertize
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {active.points.map((point, idx) => (
              <div
                key={point}
                className="flex items-start gap-3 rounded-xl border border-hairline bg-surface/60 p-4 text-sm text-carbon"
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-bold ${
                    view === "after"
                      ? "bg-teal/15 text-teal"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="leading-snug">{point}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex justify-end">
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt hover:underline"
            >
              See how the 4 stages work
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
