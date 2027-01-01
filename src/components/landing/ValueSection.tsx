"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Database,
  Sparkles,
} from "lucide-react";

const PILLARS = [
  {
    icon: Database,
    accent: "bg-brand-blue/10 text-brand-blue",
    title: "Recover dormant CRM leads",
    description:
      "Import past portal, ad, and spreadsheet enquiries, verify eligibility, and re-engage buyers you already paid to acquire.",
  },
  {
    icon: Bot,
    accent: "bg-brand-ocean/12 text-brand-ocean",
    title: "Qualify buyers in minutes",
    description:
      "Guardrailed AI answers from your approved property knowledge, captures budget and timeline, and hands off to your human team anytime.",
  },
  {
    icon: BarChart3,
    accent: "bg-brand-teal/12 text-brand-teal",
    title: "Measure real revenue stages",
    description:
      "Replace disconnected spreadsheets and chat threads with one Revenue Operations view from reactivation to confirmed calendar booking.",
  },
];

const COMPARISON = {
  before: {
    badge: "Typical Agency Today",
    headline: "High portal spend, cold databases, slow replies",
    points: [
      "Past leads sit untouched in CRMs and spreadsheets",
      "Busy sales agents reply once, late, or forget to follow up",
      "Marketing, inbox, and calendars never share context",
    ],
  },
  after: {
    badge: "With Leadvertize",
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
    <section id="why" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
        {/* Clean centered intro */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-teal">
            Why Leadvertize
          </span>
          <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] text-ink sm:text-4xl">
            Stop letting paid enquiries go cold in your CRM.
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-muted">
            Built specifically for high-value real estate decisions that require
            consistent, trusted follow-up.
          </p>
        </div>

        {/* 3 Clean Pillar Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="rounded-3xl border border-line bg-mist/60 p-7 transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/35 hover:bg-white hover:shadow-card"
              >
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${pillar.accent}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-extrabold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Compact, User-Friendly Before / After Strip */}
        <div className="mt-10 rounded-3xl border border-line bg-mist p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-navy">
                <Sparkles className="h-3.5 w-3.5 text-brand-teal" aria-hidden="true" />
                {active.badge}
              </span>
              <h3 className="mt-1 text-xl font-extrabold text-ink">
                {active.headline}
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Compare before and after Leadvertize"
              className="inline-flex rounded-full border border-line bg-white p-1 text-xs font-bold shadow-2xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={view === "before"}
                onClick={() => setView("before")}
                className={`cursor-pointer rounded-full px-4 py-2 transition-colors ${
                  view === "before"
                    ? "bg-brand-navy text-white"
                    : "text-muted hover:text-ink"
                }`}
              >
                Today (Manual)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === "after"}
                onClick={() => setView("after")}
                className={`cursor-pointer rounded-full px-4 py-2 transition-colors ${
                  view === "after"
                    ? "bg-brand-teal text-white"
                    : "text-muted hover:text-ink"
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
                className="flex items-start gap-3 rounded-2xl border border-line/80 bg-white p-4 text-sm font-medium text-ink"
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white ${
                    view === "after" ? "bg-brand-teal" : "bg-slate-400"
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
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:underline"
            >
              Explore the 4-stage workflow
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
