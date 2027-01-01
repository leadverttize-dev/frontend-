"use client";

import React, { useState } from "react";
import { ArrowRight, BarChart3, Bot, Database } from "lucide-react";

const PILLARS = [
  {
    icon: Database,
    title: "Wake up dormant databases",
    description:
      "Import past portal, ad, and spreadsheet enquiries, verify consent eligibility, and re-engage buyers you already paid to acquire.",
  },
  {
    icon: Bot,
    title: "Qualify buyers in minutes",
    description:
      "Guardrailed AI replies from approved property knowledge, captures budget and timeline, and hands warm prospects to advisors.",
  },
  {
    icon: BarChart3,
    title: "See every revenue stage",
    description:
      "Replace disconnected spreadsheets and chat threads with one Revenue Operations view from reactivation to confirmed booking.",
  },
];

const COMPARISON = {
  before: {
    label: "Manual Agency Today",
    headline: "High portal spend, cold databases, slow replies",
    points: [
      "Past leads sit untouched in CRMs and spreadsheets",
      "Busy sales agents reply once, late, or forget to follow up",
      "Marketing, inbox, and calendars never share context",
    ],
  },
  after: {
    label: "With Leadvertize",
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
    <section id="why" className="bg-aqua py-14 lg:py-20">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
        <div className="shadow-card-aqua rounded-[32px] bg-white p-7 sm:p-10 lg:p-12">
          {/* Header */}
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-coral-deep">
              Why Leadvertize
            </span>
            <h2 className="font-heading mt-2.5 text-3xl font-bold leading-[1.08] text-petrol sm:text-4xl">
              You already paid for the leads. Don’t let them go cold.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-petrol-muted">
              Real estate decisions take repeated, trusted contact. Leadvertize
              gives your team one clean workflow to recover and convert them.
            </p>
          </div>

          {/* 3 Ice-Mint Pillar Cards */}
          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isHighlighted = idx === 1;
              return (
                <article
                  key={pillar.title}
                  className={`rounded-[24px] p-6 transition-transform duration-200 hover:-translate-y-1 ${
                    isHighlighted ? "bg-lime text-petrol" : "bg-aqua-soft text-petrol"
                  }`}
                >
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                      isHighlighted
                        ? "bg-petrol text-lime"
                        : "bg-white text-petrol shadow-2xs"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading mt-4 text-lg font-bold text-petrol">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-petrol/80">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Clean Before / After Switcher */}
          <div className="mt-8 rounded-[26px] bg-aqua-soft p-6 sm:p-7">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-aqua-line/70 pb-5 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-coral-deep">
                  {active.label}
                </span>
                <h3 className="font-heading mt-1 text-xl font-bold text-petrol">
                  {active.headline}
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="Compare manual workflow vs Leadvertize"
                className="inline-flex rounded-full border-2 border-petrol/15 bg-white p-1 text-xs font-bold"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === "before"}
                  onClick={() => setView("before")}
                  className={`cursor-pointer rounded-full px-4 py-2 transition-colors ${
                    view === "before"
                      ? "bg-petrol text-white"
                      : "text-petrol-muted hover:text-petrol"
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
                      ? "bg-lime text-petrol"
                      : "text-petrol-muted hover:text-petrol"
                  }`}
                >
                  With Leadvertize
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
              {active.points.map((point, idx) => (
                <div
                  key={point}
                  className="flex items-start gap-3 rounded-2xl bg-white p-4 text-sm font-medium text-petrol"
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-heading text-xs font-bold ${
                      view === "after"
                        ? "bg-lime text-petrol"
                        : "bg-coral/20 text-coral-deep"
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
                className="inline-flex items-center gap-1.5 text-xs font-bold text-petrol underline decoration-coral decoration-2 underline-offset-4 hover:text-coral-deep"
              >
                Explore the 4-stage workflow
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
