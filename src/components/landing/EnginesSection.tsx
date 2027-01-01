"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ShieldCheck } from "lucide-react";
import { ENGINES } from "@/data/landing";
import { SectionHeading } from "./SectionHeading";

const STATUS_TONE_CLASSES: Record<"teal" | "blue" | "navy" | "amber", string> = {
  teal: "bg-teal/12 text-[#0C7C78]",
  blue: "bg-electric/12 text-navy",
  navy: "bg-navy/10 text-navy",
  amber: "bg-amber-400/20 text-[#8A6408]",
};

export function EnginesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (userInteracted || !isVisible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % ENGINES.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [userInteracted, isVisible]);

  const handleSelect = (idx: number, focus = false) => {
    setUserInteracted(true);
    setActiveIndex(idx);
    if (focus) {
      tabRefs.current[idx]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % ENGINES.length;
    if (e.key === "ArrowLeft") nextIdx = (idx - 1 + ENGINES.length) % ENGINES.length;
    if (e.key === "Home") nextIdx = 0;
    if (e.key === "End") nextIdx = ENGINES.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      handleSelect(nextIdx, true);
    }
  };

  const activeEngine = ENGINES[activeIndex];

  return (
    <section ref={sectionRef} id="engines" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="The Platform"
          title="Five engines. One revenue system."
          description="Not a generic content generator, not a social media scheduler, and not an agency. Leadvertize connects the entire journey from dormant lead to booked appointment."
          align="center"
        />

        {/* Engine Pill Tabs */}
        <div
          role="tablist"
          aria-label="Leadvertize AI engines"
          className="mb-7 flex flex-wrap justify-center gap-2.5"
        >
          {ENGINES.map((engine, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={engine.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`engine-tab-${engine.id}`}
                aria-controls={`engine-panel-${engine.id}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => handleSelect(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-full border-[1.5px] px-4 py-2.5 text-sm font-bold transition-all duration-200 sm:px-5 ${
                  selected
                    ? "bg-brand-gradient border-transparent text-white shadow-[0_14px_28px_-12px_rgba(52,120,246,0.65)]"
                    : "border-line bg-white text-ink hover:-translate-y-0.5 hover:border-electric"
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-extrabold ${
                    selected
                      ? "bg-white/25 text-white"
                      : "bg-surface text-navy"
                  }`}
                >
                  {engine.number}
                </span>
                <span>{engine.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Engine Detail Panel */}
        <div
          key={activeEngine.id}
          role="tabpanel"
          id={`engine-panel-${activeEngine.id}`}
          aria-labelledby={`engine-tab-${activeEngine.id}`}
          className="shadow-brand-sm grid grid-cols-1 gap-8 rounded-[28px] border border-line bg-gradient-to-br from-white via-white to-surface p-6 sm:p-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:p-11"
        >
          {/* Left: Explanation & Capabilities */}
          <div className="flex flex-col justify-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.15em] text-teal">
              {activeEngine.tag}
            </span>
            <h3 className="mt-3 text-2xl font-extrabold text-ink sm:text-[1.8rem]">
              {activeEngine.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {activeEngine.lede}
            </p>

            <ul className="mt-6 space-y-3.5">
              {activeEngine.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-[0.95rem] leading-snug text-ink"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal/14 text-teal">
                    <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Engine-Specific Illustrative Workspace Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-white p-5 shadow-xs sm:p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3.5">
                <div>
                  <span className="block text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-teal">
                    {activeEngine.preview.badge}
                  </span>
                  <strong className="mt-0.5 block font-display text-base font-extrabold text-navy">
                    {activeEngine.preview.heading}
                  </strong>
                </div>
                <span className="rounded-full bg-surface px-3 py-1 text-[0.72rem] font-semibold text-muted ring-1 ring-line">
                  {activeEngine.preview.sublabel}
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {activeEngine.preview.rows.map((row) => (
                  <div
                    key={row.title}
                    className="flex items-start justify-between gap-3 rounded-xl border border-line/90 bg-surface/65 p-3.5"
                  >
                    <div className="min-w-0">
                      <strong className="block text-sm font-bold text-ink">
                        {row.title}
                      </strong>
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                        {row.detail}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[0.7rem] font-extrabold ${STATUS_TONE_CLASSES[row.tone]}`}
                    >
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-xl bg-surface px-3.5 py-2.5 text-xs font-semibold text-navy">
              <ShieldCheck className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
              <span>{activeEngine.preview.footerNote}</span>
            </div>
          </div>
        </div>

        <p className="mt-7 text-center text-sm text-muted sm:text-[0.95rem]">
          Existing tools each solve one slice — CRM, automation, content, or chat.{" "}
          <strong className="font-bold text-navy">
            Leadvertize connects the complete revenue workflow.
          </strong>
        </p>
      </div>
    </section>
  );
}
