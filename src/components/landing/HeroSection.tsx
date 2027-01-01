"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

interface HeroSectionProps {
  onBookDemo: () => void;
  pilotCohortLabel: string;
}

type StageFilter = "all" | "reactivated" | "qualifying" | "booked";

const CHART_WEEKS = [
  { week: "W1", pct: 26, label: "Import & eligibility audit" },
  { week: "W2", pct: 34, label: "Initial dormant batch" },
  { week: "W3", pct: 32, label: "Follow-up tuning" },
  { week: "W4", pct: 49, label: "Segmented wave 2" },
  { week: "W5", pct: 59, label: "AI reply qualification" },
  { week: "W6", pct: 73, label: "Consultations booked", accent: true },
  { week: "W7", pct: 87, label: "Consistent nurturing", accent: true },
  { week: "W8", pct: 100, label: "Compounding pipeline", accent: true },
];

const PIPELINE_ROWS: {
  id: string;
  stage: Exclude<StageFilter, "all">;
  avatar: string;
  avatarClass: string;
  title: string;
  subtitle: string;
  chipLabel: string;
  chipClass: string;
}[] = [
  {
    id: "row-1",
    stage: "reactivated",
    avatar: "L1",
    avatarClass: "from-electric to-navy",
    title: "Dormant investor lead",
    subtitle: "Re-engaged after personalised campaign",
    chipLabel: "Reactivated",
    chipClass: "bg-teal/12 text-[#0C7C78]",
  },
  {
    id: "row-2",
    stage: "qualifying",
    avatar: "AI",
    avatarClass: "from-[#3CC6C0] to-teal",
    title: "AI Sales Agent conversation",
    subtitle: "Questions answered · buyer qualified",
    chipLabel: "Qualifying",
    chipClass: "bg-electric/12 text-navy",
  },
  {
    id: "row-3",
    stage: "booked",
    avatar: "✓",
    avatarClass: "from-[#7AA8F8] to-electric",
    title: "Meeting with sales advisor",
    subtitle: "Reminder sent · handover notes ready",
    chipLabel: "Booked",
    chipClass: "bg-amber-400/20 text-[#8A6408]",
  },
];

export function HeroSection({
  onBookDemo,
  pilotCohortLabel,
}: HeroSectionProps) {
  const [stageFilter, setStageFilter] = useState<StageFilter>("all");
  const [activeBarIdx, setActiveBarIdx] = useState<number>(7);

  const visibleRows =
    stageFilter === "all"
      ? PIPELINE_ROWS
      : PIPELINE_ROWS.filter((row) => row.stage === stageFilter);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[radial-gradient(760px_420px_at_88%_-6%,rgba(22,166,161,0.13),transparent_62%),radial-gradient(820px_520px_at_-10%_8%,rgba(52,120,246,0.13),transparent_60%),linear-gradient(180deg,#ffffff,#F4F8FD)] pb-20 pt-12 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_90%_70%_at_50%_0%,#000_30%,transparent_76%)]"
      />

      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-14 px-5 sm:px-6 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] lg:gap-12">
        {/* Left column — Value proposition */}
        <div className="min-w-0">
          <div className="shadow-brand-sm inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-full border border-line bg-white px-4 py-2 text-xs font-bold text-navy sm:text-[0.82rem]">
            <span
              className="animate-pulse-dot h-2.5 w-2.5 shrink-0 rounded-full bg-teal"
              aria-hidden="true"
            />
            <span>AI-Powered Revenue Operations for Real Estate</span>
          </div>

          <h1 className="mt-6 text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[3.35rem] lg:text-[3.95rem]">
            Turn Missed Opportunities Into{" "}
            <span className="text-brand-gradient">Revenue.</span>
          </h1>

          <p className="mt-5 max-w-[35rem] text-base leading-[1.68] text-muted sm:text-[1.12rem]">
            Leadvertize helps real estate agencies and property developers{" "}
            <strong className="font-semibold text-ink">
              reactivate dormant leads, build investor trust, and book qualified
              appointments
            </strong>{" "}
            — with five connected AI engines working as one system, not five
            disconnected tools.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onBookDemo}
              className="bg-brand-gradient inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-2xl px-7 py-3.5 text-[0.98rem] font-bold text-white shadow-[0_16px_32px_-12px_rgba(52,120,246,0.68)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_40px_-12px_rgba(52,120,246,0.75)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric"
            >
              Book a Demo
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            <a
              href="#engines"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border-[1.5px] border-line bg-white px-7 py-3.5 text-[0.98rem] font-bold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:border-electric hover:shadow-brand-sm"
            >
              Explore the Platform
            </a>
          </div>

          {/* Proof metrics */}
          <div className="mt-10 grid max-w-[540px] grid-cols-3 divide-x divide-line border-t border-line/80 pt-7">
            <div className="pr-4 sm:pr-6">
              <div className="font-display text-2xl font-extrabold leading-none text-navy sm:text-[1.78rem]">
                <AnimatedCounter target={50} />
              </div>
              <p className="mt-2 text-xs font-semibold leading-snug text-muted sm:text-[0.82rem]">
                Real estate companies worked with
              </p>
            </div>
            <div className="px-4 sm:px-6">
              <div className="font-display text-2xl font-extrabold leading-none text-navy sm:text-[1.78rem]">
                <AnimatedCounter target={8} suffix=" yrs" />
              </div>
              <p className="mt-2 text-xs font-semibold leading-snug text-muted sm:text-[0.82rem]">
                Founder experience in marketing &amp; RevOps
              </p>
            </div>
            <div className="pl-4 sm:pl-6">
              <div className="font-display text-2xl font-extrabold leading-none text-navy sm:text-[1.78rem]">
                <AnimatedCounter target={5} />
              </div>
              <p className="mt-2 text-xs font-semibold leading-snug text-muted sm:text-[0.82rem]">
                Connected AI engines in one platform
              </p>
            </div>
          </div>

          <div className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-muted sm:text-[0.84rem]">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
            <span>{pilotCohortLabel}</span>
          </div>
        </div>

        {/* Right column — Upgraded Interactive Illustrative Dashboard */}
        <div className="relative min-w-0 pt-4 lg:pt-0">
          {/* Floating notification badge — top right */}
          <div
            aria-hidden="true"
            className="animate-float-gentle shadow-brand absolute -top-4 right-2 z-20 hidden items-center gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 backdrop-blur-sm sm:flex lg:-right-3 lg:-top-6"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal/12 text-teal">
              <CalendarCheck2 className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <strong className="block text-[0.86rem] font-bold text-ink">
                Appointment booked
              </strong>
              <span className="text-[0.76rem] text-muted">
                Qualified buyer · handed to sales
              </span>
            </span>
          </div>

          {/* Main Dashboard Card */}
          <div
            role="region"
            aria-label="Illustrative Leadvertize Revenue Operations Dashboard"
            className="shadow-brand relative z-10 rounded-[26px] border border-line bg-white p-5 sm:p-6"
          >
            {/* Window header */}
            <div className="flex items-center gap-2.5 border-b border-line pb-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F6C453]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#7ED3C6]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#9DBFEC]" />
              </div>
              <span className="ml-1 font-display text-[0.95rem] font-extrabold text-navy">
                Revenue Operations
              </span>
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-teal/10 px-2.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-teal">
                <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                Live Pipeline
              </span>
            </div>

            {/* KPI cards */}
            <div className="my-4 grid grid-cols-3 gap-2.5 sm:gap-3">
              <div className="rounded-2xl border border-line bg-surface p-3 sm:p-3.5">
                <span className="block text-[0.66rem] font-bold uppercase tracking-[0.06em] text-muted sm:text-[0.7rem]">
                  Dormant leads
                </span>
                <strong className="mt-1 block font-display text-lg font-extrabold text-navy sm:text-[1.32rem]">
                  Imported
                </strong>
                <span className="mt-0.5 block text-[0.72rem] font-semibold text-teal">
                  CRM + spreadsheets
                </span>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-3 sm:p-3.5">
                <span className="block text-[0.66rem] font-bold uppercase tracking-[0.06em] text-muted sm:text-[0.7rem]">
                  Reactivated
                </span>
                <strong className="mt-1 block font-display text-lg font-extrabold text-navy sm:text-[1.32rem]">
                  Engaged
                </strong>
                <span className="mt-0.5 block text-[0.72rem] font-semibold text-teal">
                  Personalised follow-up
                </span>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-3 sm:p-3.5">
                <span className="block text-[0.66rem] font-bold uppercase tracking-[0.06em] text-muted sm:text-[0.7rem]">
                  Appointments
                </span>
                <strong className="mt-1 block font-display text-lg font-extrabold text-navy sm:text-[1.32rem]">
                  Booked
                </strong>
                <span className="mt-0.5 block text-[0.72rem] font-semibold text-teal">
                  Qualified &amp; reminded
                </span>
              </div>
            </div>

            {/* Interactive Chart */}
            <div className="rounded-2xl border border-line bg-surface p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <strong className="block text-[0.86rem] font-bold text-navy">
                    Lead engagement trajectory
                  </strong>
                  <span className="text-[0.74rem] font-medium text-muted">
                    {CHART_WEEKS[activeBarIdx]?.week}:{" "}
                    {CHART_WEEKS[activeBarIdx]?.label}
                  </span>
                </div>
                <span className="rounded-lg bg-white px-2.5 py-1 text-[0.7rem] font-bold text-navy shadow-xs ring-1 ring-line">
                  Reactivation wave
                </span>
              </div>

              <div
                className="flex h-[98px] items-end gap-2"
                role="list"
                aria-label="Weekly reactivation progression"
              >
                {CHART_WEEKS.map((bar, idx) => {
                  const isFocused = idx === activeBarIdx;
                  return (
                    <button
                      key={bar.week}
                      type="button"
                      onMouseEnter={() => setActiveBarIdx(idx)}
                      onFocus={() => setActiveBarIdx(idx)}
                      onClick={() => setActiveBarIdx(idx)}
                      aria-label={`${bar.week}: ${bar.label}`}
                      className="group relative flex h-full flex-1 cursor-pointer flex-col items-center justify-end focus:outline-none"
                    >
                      <span
                        style={{ height: `${bar.pct}%` }}
                        className={`w-full rounded-t-md rounded-b-[3px] transition-all duration-300 ${
                          bar.accent
                            ? "bg-gradient-to-b from-[#3CC6C0] to-teal"
                            : "bg-gradient-to-b from-electric to-navy"
                        } ${
                          isFocused
                            ? "ring-2 ring-electric/50 ring-offset-1 brightness-105"
                            : "opacity-85 group-hover:opacity-100"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <div className="mt-2 flex gap-2">
                {CHART_WEEKS.map((bar, idx) => (
                  <span
                    key={bar.week}
                    className={`flex-1 text-center text-[0.68rem] font-bold ${
                      idx === activeBarIdx ? "text-navy" : "text-muted"
                    }`}
                  >
                    {bar.week}
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive Stage Filter + Pipeline Activity */}
            <div className="mt-4">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[0.74rem] font-bold uppercase tracking-[0.08em] text-muted">
                  Workflow Activity
                </span>
                <div
                  className="inline-flex rounded-lg border border-line bg-surface p-0.5 text-[0.72rem] font-semibold"
                  role="group"
                  aria-label="Filter pipeline activity"
                >
                  {(
                    [
                      { key: "all", label: "All" },
                      { key: "reactivated", label: "Reactivated" },
                      { key: "qualifying", label: "Qualifying" },
                      { key: "booked", label: "Booked" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setStageFilter(tab.key)}
                      className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${
                        stageFilter === tab.key
                          ? "bg-white font-bold text-navy shadow-xs"
                          : "text-muted hover:text-navy"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                {visibleRows.map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center gap-3 rounded-2xl border border-line bg-white px-3.5 py-2.5 transition-colors hover:border-electric/40"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br font-display text-xs font-extrabold text-white ${row.avatarClass}`}
                    >
                      {row.avatar}
                    </span>
                    <div className="min-w-0 flex-1">
                      <strong className="block truncate text-[0.86rem] font-bold text-ink">
                        {row.title}
                      </strong>
                      <span className="block truncate text-[0.76rem] text-muted">
                        {row.subtitle}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[0.7rem] font-extrabold ${row.chipClass}`}
                    >
                      {row.chipLabel}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Guardrail footer strip */}
            <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-surface/80 px-3.5 py-2 text-[0.73rem] font-medium text-muted">
              <span className="inline-flex items-center gap-1.5 text-navy">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                Human approval &amp; opt-out controls built in
              </span>
              <span className="hidden text-[0.7rem] text-muted sm:inline">
                Interactive preview
              </span>
            </div>
          </div>

          {/* Floating notification badge — bottom left */}
          <div
            aria-hidden="true"
            className="animate-float-delayed shadow-brand absolute -left-4 bottom-12 z-20 hidden items-center gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 backdrop-blur-sm xl:flex"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric/12 text-electric">
              <TrendingUp className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <strong className="block text-[0.86rem] font-bold text-ink">
                Dormant lead revived
              </strong>
              <span className="text-[0.76rem] text-muted">
                From spreadsheet to pipeline
              </span>
            </span>
          </div>

          <p className="mt-4 text-center text-xs text-muted">
            Illustrative product concept — showing the revenue workflow Leadvertize is built to deliver.
          </p>
        </div>
      </div>
    </section>
  );
}
