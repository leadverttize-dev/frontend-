"use client";

import React, { useState } from "react";
import { ArrowRight, BarChart3, Bot, Database } from "lucide-react";

const CARDS = {
  before: [
    {
      icon: Database,
      tag: "Lead Leakage",
      title: "Paid enquiries sit idle in spreadsheets",
      description:
        "Portal leads, ad enquiries, and referrals accumulate in your CRM while buyers cool off after a single missed call.",
    },
    {
      icon: Bot,
      tag: "Manual Follow-Up",
      title: "Slow replies lose serious investors",
      description:
        "Busy advisors cannot nurture hundreds of past prospects consistently across weeks of property consideration.",
    },
    {
      icon: BarChart3,
      tag: "Disconnected Tools",
      title: "Zero visibility from enquiry to meeting",
      description:
        "Marketing, chat threads, and calendars stay siloed — hiding exactly where pipeline revenue drops off.",
    },
  ],
  after: [
    {
      icon: Database,
      tag: "Reactivation",
      title: "Wake up dormant databases safely",
      description:
        "Import CRM & CSV lists, deduplicate records, verify consent eligibility, and re-engage buyers you already paid to acquire.",
    },
    {
      icon: Bot,
      tag: "Qualification",
      title: "Answer and qualify in minutes",
      description:
        "Guardrailed AI responds strictly from approved property knowledge, captures budget and timeline, and escalates to humans anytime.",
    },
    {
      icon: BarChart3,
      tag: "Attribution",
      title: "Track every stage in one view",
      description:
        "Reconcile eligible leads, approved sends, replies, opt-outs, and confirmed calendar bookings in one Revenue Operations dashboard.",
    },
  ],
};

export function ValueSection() {
  const [mode, setMode] = useState<"before" | "after">("after");
  const items = CARDS[mode];

  return (
    <section id="why" className="bg-aqua-band px-5 py-20 sm:px-7 md:py-28">
      <div className="mx-auto max-w-[1120px]">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[600px]">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-coral-deep">
              Why Leadvertize
            </span>
            <h2 className="font-heading mt-3 text-[28px] font-bold leading-[1.1] tracking-tight text-petrol md:text-[40px] lg:text-[44px]">
              Following up shouldn’t cost your team their week.
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-petrol-muted">
              Compare how real estate teams handle past enquiries manually versus
              running Leadvertize.
            </p>
          </div>

          {/* Refined Segmented Switch */}
          <div
            role="tablist"
            aria-label="Compare manual operations with Leadvertize"
            className="inline-flex rounded-xl border border-line bg-white p-1 text-xs font-semibold shadow-2xs dark:bg-card"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "before"}
              onClick={() => setMode("before")}
              className={`cursor-pointer rounded-lg px-4 py-2 transition-colors ${
                mode === "before"
                  ? "bg-petrol-fixed text-white dark:bg-lime dark:text-petrol-fixed"
                  : "text-petrol-muted hover:text-petrol"
              }`}
            >
              Today (Manual)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "after"}
              onClick={() => setMode("after")}
              className={`cursor-pointer rounded-lg px-4 py-2 transition-colors ${
                mode === "after"
                  ? "bg-petrol-fixed text-white dark:bg-lime dark:text-petrol-fixed"
                  : "text-petrol-muted hover:text-petrol"
              }`}
            >
              With Leadvertize
            </button>
          </div>
        </div>

        {/* 3 Crisp, Elevated White Cards */}
        <div className="mt-11 grid grid-cols-1 gap-5 md:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="shadow-card-clean flex flex-col rounded-2xl border border-line bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-petrol/20 dark:bg-card"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-petrol">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold ${
                      mode === "after"
                        ? "bg-lime-soft text-petrol dark:text-lime"
                        : "bg-coral/12 text-coral-deep"
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-heading mt-5 text-lg font-bold leading-snug text-petrol">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-petrol-muted">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex justify-end">
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-petrol transition-colors hover:text-coral-deep"
          >
            See how the 4-step workflow runs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
