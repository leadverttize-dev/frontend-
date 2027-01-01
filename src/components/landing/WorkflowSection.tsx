"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { WORKFLOW_STEPS } from "@/data/landing";
import { SectionHeading } from "./SectionHeading";

export function WorkflowSection() {
  const [completedCount, setCompletedCount] = useState(0);
  const [selectedStep, setSelectedStep] = useState<number>(1);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const hasPlayedRef = useRef(false);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const runSequence = useCallback(() => {
    clearTimers();
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setCompletedCount(WORKFLOW_STEPS.length);
      setSelectedStep(WORKFLOW_STEPS.length);
      return;
    }

    setCompletedCount(0);
    setSelectedStep(1);

    WORKFLOW_STEPS.forEach((step, idx) => {
      const id = window.setTimeout(() => {
        setCompletedCount(idx + 1);
        setSelectedStep(step.step);
      }, 240 + idx * 380);
      timersRef.current.push(id);
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          runSequence();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimers();
    };
  }, [runSequence]);

  const progressPercent = (completedCount / WORKFLOW_STEPS.length) * 100;
  const activeStepData =
    WORKFLOW_STEPS.find((s) => s.step === selectedStep) ?? WORKFLOW_STEPS[0];

  return (
    <section
      id="workflow"
      className="bg-dark-grid relative overflow-hidden bg-obsidian py-20 text-white lg:py-24"
    >
      {/* Subtle emerald aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[340px] w-[680px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="End-to-End Pipeline"
            title="From dormant lead to"
            accentWord="booked appointment."
            description="Eight connected operational stages running inside one workspace. Click any step to inspect how it works."
            tone="dark"
          />

          <button
            type="button"
            onClick={runSequence}
            className="mb-10 inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-bold text-white transition-all hover:border-emerald-400/50 hover:bg-emerald-400/12 lg:mb-14"
          >
            <Play className="h-3.5 w-3.5 fill-emerald-300 text-emerald-300" aria-hidden="true" />
            Replay Walkthrough
          </button>
        </div>

        <div ref={trackRef}>
          {/* Glowing Progress Track */}
          <div
            className="mb-7 h-1.5 overflow-hidden rounded-full bg-white/10"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-emerald-300 to-amber-300 transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* 2-Row Connected Pipeline Grid */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => {
              const isRevealed = item.step <= completedCount;
              const isSelected = item.step === selectedStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => {
                    clearTimers();
                    setCompletedCount(WORKFLOW_STEPS.length);
                    setSelectedStep(item.step);
                  }}
                  aria-pressed={isSelected}
                  className={`group flex cursor-pointer flex-col rounded-2xl border p-5 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-emerald-400/60 bg-emerald-400/12 ring-1 ring-emerald-400/30"
                      : isRevealed
                        ? "border-white/12 bg-obsidian-soft/90 hover:border-white/30"
                        : "border-white/6 bg-white/[0.02] opacity-45"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg font-display text-xs font-extrabold transition-colors ${
                        isSelected
                          ? "bg-emerald-400 text-obsidian"
                          : isRevealed
                            ? "bg-white/12 text-emerald-300"
                            : "bg-white/5 text-slate-400"
                      }`}
                    >
                      0{item.step}
                    </span>
                    <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[0.66rem] font-semibold text-slate-300">
                      {item.engine}
                    </span>
                  </div>
                  <h3 className="text-[0.98rem] font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-[0.8rem]">
                    {item.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Spotlight Bar */}
          <div className="mt-6 flex flex-col gap-2 rounded-2xl border border-emerald-400/25 bg-obsidian-card px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <span className="text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-emerald-300">
                Active Step 0{activeStepData.step} · {activeStepData.engine}
              </span>
              <p className="mt-1 text-sm text-slate-200 sm:text-[0.95rem]">
                <strong className="font-bold text-white">
                  {activeStepData.title}:
                </strong>{" "}
                {activeStepData.detail}
              </p>
            </div>
            <span className="shrink-0 text-xs font-bold text-amber-300">
              {completedCount}/{WORKFLOW_STEPS.length} stages active
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
