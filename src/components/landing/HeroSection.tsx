"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";

interface HeroSectionProps {
  onBookDemo: () => void;
  pilotCohortLabel: string;
}

interface DossierTab {
  code: string;
  label: string;
  stamp: string;
  stampTone: "clay" | "ochre" | "sage";
  recordId: string;
  property: string;
  buyer: string;
  timeline: string;
  excerpt: string;
  footerNote: string;
}

const DOSSIER_TABS: DossierTab[] = [
  {
    code: "01",
    label: "Dormant",
    stamp: "CONSENT VERIFIED",
    stampTone: "ochre",
    recordId: "FILE #DXB-4092 · 114 DAYS INACTIVE",
    property: "2BR Waterfront Residence · Dubai Marina",
    buyer: "Tariq A. — Past Portal Enquiry",
    timeline: "Imported from Agency CRM · Deduplicated & Eligible",
    excerpt:
      "Lead sat untouched since last quarter after an initial unanswered call. Leadvertize segments the contact by prior community interest and prepares an approved reactivation note.",
    footerNote: "Suppression list & quiet-hour rules verified automatically",
  },
  {
    code: "02",
    label: "Re-Engaged",
    stamp: "HUMAN APPROVED",
    stampTone: "clay",
    recordId: "WAVE #02 · MANAGER SIGN-OFF",
    property: "Personalised Outbound Note Sent",
    buyer: "Tariq A. replied within 18 minutes",
    timeline: "“Still exploring 2BR investment options for Q2 handover.”",
    excerpt:
      "No generic newsletter blast. Because the outreach referenced his actual past enquiry and verified inventory facts, the buyer re-entered the conversation.",
    footerNote: "Automation paused immediately upon prospect reply",
  },
  {
    code: "03",
    label: "Qualified",
    stamp: "FACT-GROUNDED AI",
    stampTone: "ochre",
    recordId: "INBOX · TAKEOVER READY",
    property: "Budget: AED 2.2M–2.6M · Purpose: Investment",
    buyer: "AI Sales Agent + Advisor Oversight",
    timeline: "Location, unit type, budget & timeline structured",
    excerpt:
      "AI answered handover and service-charge FAQs strictly from approved agency documentation — escalating nothing unverified and capturing every qualification field.",
    footerNote: "One-click human takeover available at every turn",
  },
  {
    code: "04",
    label: "Booked",
    stamp: "MEETING LOCKED",
    stampTone: "sage",
    recordId: "CALENDAR · THU 11:00 GST",
    property: "30-Min Private Consultation Confirmed",
    buyer: "Handed to Senior Property Advisor",
    timeline: "Reminder scheduled · Full transcript attached",
    excerpt:
      "Your advisor walks into a confirmed call with a warm, qualified investor — without having spent a dirham on fresh portal ads.",
    footerNote: "Tracked transparently inside Revenue Operations reporting",
  },
];

const STAMP_STYLE: Record<"clay" | "ochre" | "sage", string> = {
  clay: "border-terracotta/50 text-terracotta bg-terracotta/6",
  ochre: "border-ochre/55 text-[#8A641F] bg-ochre/8",
  sage: "border-sage/50 text-sage bg-sage-soft",
};

export function HeroSection({
  onBookDemo,
  pilotCohortLabel,
}: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState(3);
  const dossier = DOSSIER_TABS[activeTab];

  return (
    <section id="top" className="border-b border-rule bg-limestone">
      <div className="mx-auto max-w-[1220px] px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:pb-24 lg:pt-20">
        {/* Top Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
          <span className="font-mono-tech text-[0.72rem] uppercase tracking-[0.14em] text-charcoal">
            {pilotCohortLabel}
          </span>
          <span className="font-mono-tech hidden text-[0.72rem] uppercase tracking-[0.14em] text-stone-muted sm:inline">
            UAE · UNITED KINGDOM · PAKISTAN
          </span>
        </div>

        {/* Sculptural Full-Width Editorial Headline */}
        <h1 className="font-editorial mt-9 max-w-[18ch] text-[2.75rem] font-medium leading-[1.01] tracking-[-0.03em] text-espresso sm:text-[4.15rem] lg:text-[5.25rem]">
          Your best deals are{" "}
          <span className="italic text-terracotta">already</span> sitting in
          your CRM.
        </h1>

        {/* Hairline Split Grid Below Headline */}
        <div className="mt-10 grid grid-cols-1 gap-10 border-t border-rule pt-9 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Thesis Column (5 cols) */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="text-base leading-[1.72] text-charcoal sm:text-[1.08rem]">
                Leadvertize is an AI Revenue Operations system built for real
                estate agencies and property developers. We reactivate dormant
                databases, qualify buyers with approved knowledge, and book
                confirmed meetings directly onto advisor calendars.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookDemo}
                  className="inline-flex min-h-[52px] cursor-pointer items-center gap-2.5 bg-terracotta px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-terracotta-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
                >
                  Book a Walkthrough
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#how-it-works"
                  className="font-mono-tech inline-flex min-h-[52px] items-center gap-2 border border-rule bg-paper px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-espresso transition-colors hover:border-espresso"
                >
                  See the system
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quiet Architectural Spec List */}
            <div className="grid grid-cols-3 gap-4 border-t border-rule pt-6">
              <div>
                <strong className="font-editorial block text-3xl font-semibold text-espresso">
                  50
                </strong>
                <span className="font-mono-tech mt-1 block text-[0.66rem] uppercase tracking-[0.1em] text-stone-muted">
                  Property firms
                </span>
              </div>
              <div>
                <strong className="font-editorial block text-3xl font-semibold text-espresso">
                  8 yrs
                </strong>
                <span className="font-mono-tech mt-1 block text-[0.66rem] uppercase tracking-[0.1em] text-stone-muted">
                  RevOps field work
                </span>
              </div>
              <div>
                <strong className="font-editorial block text-3xl font-semibold text-espresso">
                  05
                </strong>
                <span className="font-mono-tech mt-1 block text-[0.66rem] uppercase tracking-[0.1em] text-stone-muted">
                  Linked engines
                </span>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Tactile Real Estate Recovery Dossier */}
          <div className="lg:col-span-7">
            <div
              role="region"
              aria-label="Illustrative Lead Recovery Dossier"
              className="shadow-folio border border-espresso/15 bg-paper"
            >
              {/* Index Tabs like Physical File Folder Dividers */}
              <div
                role="tablist"
                aria-label="Inspect stages of a recovered lead"
                className="grid grid-cols-4 border-b border-rule bg-sand/55"
              >
                {DOSSIER_TABS.map((tab, idx) => {
                  const selected = idx === activeTab;
                  return (
                    <button
                      key={tab.code}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(idx)}
                      className={`flex cursor-pointer flex-col items-start border-r border-rule px-3 py-3 text-left transition-colors last:border-r-0 sm:px-4 sm:py-3.5 ${
                        selected
                          ? "bg-paper text-espresso"
                          : "text-stone-muted hover:bg-paper/60 hover:text-espresso"
                      }`}
                    >
                      <span
                        className={`font-mono-tech text-[0.65rem] font-semibold ${
                          selected ? "text-terracotta" : "text-stone-muted"
                        }`}
                      >
                        [{tab.code}]
                      </span>
                      <span className="mt-0.5 text-xs font-bold sm:text-[0.82rem]">
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Dossier Sheet Body */}
              <div key={dossier.code} role="tabpanel" className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-rule pb-4">
                  <span className="font-mono-tech text-[0.7rem] uppercase tracking-[0.12em] text-stone-muted">
                    {dossier.recordId}
                  </span>
                  <span
                    className={`font-mono-tech border px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.12em] ${STAMP_STYLE[dossier.stampTone]}`}
                  >
                    {dossier.stamp}
                  </span>
                </div>

                <div className="mt-5">
                  <h2 className="font-editorial text-2xl font-medium text-espresso sm:text-[1.75rem]">
                    {dossier.property}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-charcoal">
                    {dossier.buyer}
                  </p>
                </div>

                <div className="mt-5 border-l-2 border-terracotta bg-limestone/70 px-4 py-3 text-sm font-medium text-espresso">
                  {dossier.timeline}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-charcoal">
                  {dossier.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {dossier.footerNote}
                  </span>
                  <span className="font-mono-tech text-[0.65rem] uppercase tracking-wider text-stone-muted">
                    Illustrative Concept
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
