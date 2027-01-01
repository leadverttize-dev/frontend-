"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Database,
  GitBranch,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const LEAK_FLOW = [
  {
    step: "01",
    title: "Paid Lead Arrives",
    desc: "Portals, ads, and referrals bring in enquiries at real acquisition cost.",
  },
  {
    step: "02",
    title: "Follow-Up Slips",
    desc: "Busy brokers reply once or late — high-intent buyers cool off within days.",
  },
  {
    step: "03",
    title: "Tools Stay Siloed",
    desc: "CRM, marketing, and chat never share context across the sales cycle.",
  },
  {
    step: "04",
    title: "Revenue Walks Away",
    desc: "Buyers close elsewhere while your paid leads sit cold in spreadsheets.",
    danger: true,
  },
];

const RECOVER_FLOW = [
  {
    step: "01",
    title: "Database Unified",
    desc: "CRM & CSV records are cleaned, deduplicated, and consent-checked.",
  },
  {
    step: "02",
    title: "Personalised Waves",
    desc: "Approved AI outreach re-engages contacts around their property interests.",
  },
  {
    step: "03",
    title: "AI Qualifies Promptly",
    desc: "Questions answered from approved facts with instant human takeover.",
  },
  {
    step: "04",
    title: "Meetings Booked",
    desc: "Qualified consultations land on advisor calendars with full attribution.",
    success: true,
  },
];

const CORE_GAPS = [
  {
    icon: Database,
    title: "Dormant databases",
    desc: "Thousands of past enquiries sit untouched in CRMs and spreadsheets.",
  },
  {
    icon: RefreshCw,
    title: "Inconsistent follow-up",
    desc: "One-off calls lose property buyers who need structured nurturing.",
  },
  {
    icon: ShieldCheck,
    title: "Low investor trust",
    desc: "Generic updates fail to build authority before an advisor call.",
  },
  {
    icon: BarChart3,
    title: "Blind pipeline",
    desc: "Leaders can’t pinpoint where enquiries drop before booking.",
  },
];

export function ProblemSection() {
  const [mode, setMode] = useState<"leak" | "recover">("leak");
  const [dormantLeads, setDormantLeads] = useState<number>(3500);

  // Operational workload estimate (transparently operational — never claiming guaranteed sales/ROI)
  const manualFollowUpHours = Math.round((dormantLeads * 4) / 60);
  const suggestedPilotWaves = dormantLeads <= 1500 ? 2 : dormantLeads <= 6000 ? 4 : 6;

  return (
    <section
      id="problem"
      className="border-t border-stone-line bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="The Bottleneck"
          title="You already paid for the leads. They’re sitting in your CRM,"
          accentWord="going cold."
          description="Real estate teams invest heavily in portals and paid campaigns — yet lose the upside to manual follow-up gaps and disconnected tools."
        />

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Hero Bento Card (7 cols): Interactive Leakage vs Recovery Funnel */}
          <div className="shadow-card-soft flex flex-col justify-between rounded-[26px] border border-stone-line bg-ivory p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                    Workflow Comparison
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold text-obsidian">
                    {mode === "leak"
                      ? "Where paid real estate leads leak today"
                      : "How Leadvertize closes the gap"}
                  </h3>
                </div>

                {/* User-friendly segmented toggle */}
                <div
                  role="tablist"
                  aria-label="Compare manual workflow vs Leadvertize"
                  className="inline-flex rounded-full border border-stone-line bg-white p-1 text-xs font-bold shadow-2xs"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "leak"}
                    onClick={() => setMode("leak")}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 transition-all ${
                      mode === "leak"
                        ? "bg-obsidian text-white"
                        : "text-muted hover:text-obsidian"
                    }`}
                  >
                    Without System
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "recover"}
                    onClick={() => setMode("recover")}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 transition-all ${
                      mode === "recover"
                        ? "bg-emerald-deep text-white"
                        : "text-muted hover:text-obsidian"
                    }`}
                  >
                    With Leadvertize
                  </button>
                </div>
              </div>

              {/* 2x2 Visual Step Cards */}
              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {mode === "leak"
                  ? LEAK_FLOW.map((item) => (
                      <div
                        key={item.step}
                        className={`rounded-2xl border p-4 transition-all ${
                          item.danger
                            ? "border-amber-300/80 bg-[#FFF8EB]"
                            : "border-stone-line bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-display text-xs font-extrabold ${
                              item.danger ? "text-amber-800" : "text-muted"
                            }`}
                          >
                            STAGE {item.step}
                          </span>
                          {item.danger ? (
                            <AlertTriangle
                              className="h-4 w-4 text-amber-700"
                              aria-hidden="true"
                            />
                          ) : item.step === "02" ? (
                            <Clock className="h-4 w-4 text-muted" aria-hidden="true" />
                          ) : (
                            <GitBranch
                              className="h-4 w-4 text-muted"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <strong
                          className={`mt-2 block text-[0.96rem] font-bold ${
                            item.danger ? "text-amber-950" : "text-obsidian"
                          }`}
                        >
                          {item.title}
                        </strong>
                        <p className="mt-1 text-xs leading-relaxed text-muted sm:text-[0.82rem]">
                          {item.desc}
                        </p>
                      </div>
                    ))
                  : RECOVER_FLOW.map((item) => (
                      <div
                        key={item.step}
                        className={`rounded-2xl border p-4 transition-all ${
                          item.success
                            ? "border-emerald-500/40 bg-emerald-50/80"
                            : "border-emerald-500/20 bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-xs font-extrabold text-emerald-deep">
                            STAGE {item.step}
                          </span>
                          {item.success ? (
                            <CalendarCheck
                              className="h-4 w-4 text-emerald-deep"
                              aria-hidden="true"
                            />
                          ) : (
                            <CheckCircle2
                              className="h-4 w-4 text-emerald-brand"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <strong className="mt-2 block text-[0.96rem] font-bold text-obsidian">
                          {item.title}
                        </strong>
                        <p className="mt-1 text-xs leading-relaxed text-muted sm:text-[0.82rem]">
                          {item.desc}
                        </p>
                      </div>
                    ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 rounded-xl border border-stone-line bg-white px-4 py-3 text-xs font-medium text-muted">
              <Sparkles className="h-4 w-4 shrink-0 text-emerald-brand" aria-hidden="true" />
              <span>
                Switch the toggle above to compare manual CRM follow-up against
                Leadvertize’s unified revenue operations flow.
              </span>
            </div>
          </div>

          {/* Right Column (5 cols): Interactive Database Workload Check + Compact Gap List */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Interactive Dormant Database Operational Estimator */}
            <div className="rounded-[26px] border border-obsidian bg-obsidian p-6 text-white shadow-elevated">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-emerald-300">
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  Database Workload Check
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[0.72rem] font-bold text-white">
                  {dormantLeads.toLocaleString("en-US")} leads
                </span>
              </div>

              <h3 className="mt-2.5 text-lg font-bold text-white">
                How many past leads are in your CRM?
              </h3>

              <div className="mt-4">
                <label htmlFor="dormant-slider" className="sr-only">
                  Approximate dormant leads in your CRM
                </label>
                <input
                  id="dormant-slider"
                  type="range"
                  min={500}
                  max={25000}
                  step={500}
                  value={dormantLeads}
                  onChange={(e) => setDormantLeads(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-emerald-400"
                />
                <div className="mt-1.5 flex justify-between text-[0.7rem] font-medium text-slate-400">
                  <span>500</span>
                  <span>10,000</span>
                  <span>25,000+</span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                  <span className="block text-[0.68rem] font-semibold uppercase tracking-wider text-slate-400">
                    Manual Outreach Effort
                  </span>
                  <strong className="mt-1 block font-display text-2xl font-extrabold text-emerald-300">
                    ~{manualFollowUpHours.toLocaleString("en-US")} hrs
                  </strong>
                  <span className="mt-0.5 block text-[0.7rem] text-slate-400">
                    at ~4 mins/lead manually
                  </span>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                  <span className="block text-[0.68rem] font-semibold uppercase tracking-wider text-slate-400">
                    Suggested Pilot Waves
                  </span>
                  <strong className="mt-1 block font-display text-2xl font-extrabold text-amber-300">
                    {suggestedPilotWaves} batches
                  </strong>
                  <span className="mt-0.5 block text-[0.7rem] text-slate-400">
                    controlled &amp; consent-gated
                  </span>
                </div>
              </div>

              <p className="mt-3.5 text-[0.7rem] leading-relaxed text-slate-400">
                Illustrative operational estimate for manual follow-up workload — not a sales or ROI guarantee.
              </p>
            </div>

            {/* 4 Compact Pain Points */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CORE_GAPS.map((gap) => {
                const Icon = gap.icon;
                return (
                  <article
                    key={gap.title}
                    className="rounded-2xl border border-stone-line bg-ivory p-4 transition-colors hover:border-obsidian/25 hover:bg-white"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-deep shadow-2xs ring-1 ring-stone-line">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h4 className="text-sm font-extrabold text-obsidian">
                        {gap.title}
                      </h4>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {gap.desc}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
