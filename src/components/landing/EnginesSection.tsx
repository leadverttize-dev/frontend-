"use client";

import React, { useState } from "react";
import { Check, ChevronRight, ShieldCheck } from "lucide-react";
import { ENGINES } from "@/data/landing";
import { SectionHeading } from "./SectionHeading";

const PREVIEW_BADGE_CLASSES: Record<"teal" | "blue" | "navy" | "amber", string> = {
  teal: "bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/30",
  blue: "bg-sky-400/15 text-sky-200 ring-1 ring-sky-400/30",
  navy: "bg-white/10 text-slate-200 ring-1 ring-white/15",
  amber: "bg-amber-400/15 text-amber-200 ring-1 ring-amber-400/30",
};

export function EnginesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeEngine = ENGINES[activeIndex];

  return (
    <section
      id="engines"
      className="border-t border-stone-line bg-ivory py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="The Platform"
          title="Five engines working as"
          accentWord="one revenue system."
          description="Select any engine on the left to inspect how it connects dormant lead recovery, buyer qualification, and pipeline measurement."
        />

        {/* Vertical Split Explorer (Accordion Left + Sticky Obsidian Stage Right) */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left Column (5 cols): Interactive Engine Rail */}
          <div
            role="tablist"
            aria-label="Leadvertize AI Engines"
            aria-orientation="vertical"
            className="flex flex-col gap-3 lg:col-span-5"
          >
            {ENGINES.map((engine, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={engine.id}
                  type="button"
                  role="tab"
                  id={`engine-tab-${engine.id}`}
                  aria-controls={`engine-panel-${engine.id}`}
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`group w-full cursor-pointer rounded-2xl border p-4 text-left transition-all duration-200 sm:p-5 ${
                    isSelected
                      ? "border-obsidian bg-white shadow-card-soft ring-1 ring-obsidian/10"
                      : "border-stone-line bg-white/65 hover:border-obsidian/25 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-xs font-extrabold transition-colors ${
                          isSelected
                            ? "bg-obsidian text-emerald-300"
                            : "bg-ivory-deep text-obsidian group-hover:bg-obsidian/10"
                        }`}
                      >
                        0{engine.number}
                      </span>
                      <div>
                        <span className="block text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-emerald-deep">
                          {engine.tag}
                        </span>
                        <strong className="block font-display text-[1rem] font-extrabold text-obsidian">
                          {engine.title}
                        </strong>
                      </div>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isSelected
                          ? "translate-x-0.5 text-obsidian"
                          : "text-muted group-hover:translate-x-0.5"
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {isSelected && (
                    <p className="mt-3 border-t border-stone-line/80 pt-3 text-sm leading-relaxed text-muted">
                      {engine.lede}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column (7 cols): Sticky Dark Obsidian Detail Stage */}
          <div
            key={activeEngine.id}
            role="tabpanel"
            id={`engine-panel-${activeEngine.id}`}
            aria-labelledby={`engine-tab-${activeEngine.id}`}
            className="shadow-dark-deck bg-dark-grid rounded-[28px] bg-obsidian p-6 text-white sm:p-8 lg:sticky lg:top-24 lg:col-span-7"
          >
            {/* Stage Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div>
                <span className="inline-block text-[0.7rem] font-extrabold uppercase tracking-[0.15em] text-emerald-300">
                  {activeEngine.preview.badge}
                </span>
                <h3 className="mt-1 text-2xl font-extrabold text-white">
                  {activeEngine.preview.heading}
                </h3>
              </div>
              <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-slate-300">
                {activeEngine.preview.sublabel}
              </span>
            </div>

            {/* Live Workflow Cards */}
            <div className="mt-5 space-y-3">
              {activeEngine.preview.rows.map((row) => (
                <div
                  key={row.title}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-obsidian-soft/90 p-4"
                >
                  <div className="min-w-0">
                    <strong className="block text-sm font-bold text-white">
                      {row.title}
                    </strong>
                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-400">
                      {row.detail}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[0.68rem] font-extrabold ${PREVIEW_BADGE_CLASSES[row.tone]}`}
                  >
                    {row.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Key Capabilities Checklist */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <span className="text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-slate-400">
                Core Capabilities
              </span>
              <ul className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activeEngine.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200 sm:text-[0.82rem]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Guardrail Banner */}
            <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-xs font-medium text-emerald-200">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{activeEngine.preview.footerNote}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
