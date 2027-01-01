"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

const LEDGER_ROWS = [
  {
    num: "01",
    label: "Dormant Pipeline",
    beforeTitle: "Thousands of paid enquiries sit untouched",
    beforeDesc:
      "Portals, ads, and referrals fill spreadsheets every month — yet after one missed call, past buyers vanish into cold CRM tabs.",
    afterTitle: "Past leads wake up systematically",
    afterDesc:
      "Import CRM and CSV contacts with automatic deduplication, segment by property interest, and launch consent-checked reactivation waves.",
  },
  {
    num: "02",
    label: "Response & Trust",
    beforeTitle: "Delayed, generic replies lose serious investors",
    beforeDesc:
      "High-value property purchases take weeks of consideration. Busy advisors cannot chase every prospect consistently.",
    afterTitle: "Fact-grounded AI qualifies in minutes",
    afterDesc:
      "Enquiries receive accurate answers strictly from your approved property knowledge — capturing budget and timeline before human handover.",
  },
  {
    num: "03",
    label: "Revenue Visibility",
    beforeTitle: "Disconnected tools hide where deals leak",
    beforeDesc:
      "CRM, marketing campaigns, WhatsApp/email replies, and calendars live in separate silos with no shared attribution.",
    afterTitle: "One Revenue Operations ledger",
    afterDesc:
      "Track eligible contacts, approved sends, qualified replies, opt-outs, and confirmed appointments in one clear operational view.",
  },
];

export function ValueSection() {
  const [mode, setMode] = useState<"after" | "before">("after");

  return (
    <section id="why" className="border-b border-rule bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Column (5 cols) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-terracotta">
              01 / The Reality
            </span>

            <h2 className="font-editorial mt-4 text-3xl font-medium leading-[1.08] tracking-[-0.025em] text-espresso sm:text-[2.65rem]">
              Real estate doesn’t have a lead problem. It has a{" "}
              <span className="italic">follow-up</span> problem.
            </h2>

            <p className="mt-5 text-sm leading-[1.75] text-charcoal sm:text-base">
              Agencies spend aggressively to attract property buyers, then lose
              the return between enquiry and consultation. Flip the ledger to
              compare manual operations against Leadvertize.
            </p>

            {/* Tactile Sharp Segmented Switch */}
            <div
              role="tablist"
              aria-label="Compare manual operations with Leadvertize"
              className="mt-8 inline-grid grid-cols-2 border border-espresso bg-limestone p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "before"}
                onClick={() => setMode("before")}
                className={`font-mono-tech cursor-pointer px-4 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.1em] transition-colors ${
                  mode === "before"
                    ? "bg-espresso text-paper"
                    : "text-charcoal hover:text-espresso"
                }`}
              >
                Manual Today
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "after"}
                onClick={() => setMode("after")}
                className={`font-mono-tech cursor-pointer px-4 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.1em] transition-colors ${
                  mode === "after"
                    ? "bg-terracotta text-paper"
                    : "text-charcoal hover:text-espresso"
                }`}
              >
                With Leadvertize
              </button>
            </div>
          </div>

          {/* Right Column: Oversized Architectural Index Rows (7 cols) */}
          <div className="divide-y divide-rule border-y border-rule lg:col-span-7">
            {LEDGER_ROWS.map((row) => {
              const isAfter = mode === "after";
              return (
                <article
                  key={row.num}
                  className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-[90px_minmax(0,1fr)] sm:gap-6 sm:py-9"
                >
                  <div>
                    <span
                      className={`font-editorial text-4xl font-normal leading-none sm:text-5xl ${
                        isAfter ? "text-terracotta" : "text-stone-muted"
                      }`}
                    >
                      {row.num}
                    </span>
                    <span className="font-mono-tech mt-2 block text-[0.64rem] uppercase tracking-[0.14em] text-stone-muted">
                      {row.label}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-editorial text-xl font-medium leading-snug text-espresso sm:text-2xl">
                      {isAfter ? row.afterTitle : row.beforeTitle}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.75] text-charcoal sm:text-[0.96rem]">
                      {isAfter ? row.afterDesc : row.beforeDesc}
                    </p>
                  </div>
                </article>
              );
            })}

            <div className="flex items-center justify-between py-5">
              <span className="font-mono-tech text-[0.7rem] uppercase tracking-[0.12em] text-stone-muted">
                Built for agencies &amp; property developers
              </span>
              <a
                href="#how-it-works"
                className="font-mono-tech inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-terracotta hover:underline"
              >
                Inspect the 4-Act System
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
