"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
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
      }, 280 + idx * 420);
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
      { threshold: 0.25 }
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
      className="bg-gradient-to-b from-surface to-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="How It Works"
          title="From dormant lead to booked appointment"
          description="Eight connected stages, supported by one Revenue Operations dashboard. Click any step to inspect how it fits into the pipeline."
          align="center"
        />

        <div ref={trackRef}>
          {/* Animated Progress Bar */}
          <div
            className="mb-8 h-1.5 overflow-hidden rounded-full bg-[#E1ECF8]"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-electric to-teal transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* 8-Step Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                  className={`group flex cursor-pointer flex-col rounded-[20px] border-[1.5px] bg-white p-5 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-electric shadow-brand-sm ring-2 ring-electric/15"
                      : isRevealed
                        ? "border-[#BCD2EF] shadow-xs hover:-translate-y-0.5 hover:border-electric"
                        : "translate-y-1 border-line opacity-50"
                  }`}
                >
                  <div className="mb-3.5 flex items-center justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl font-display text-sm font-extrabold transition-all duration-300 ${
                        isRevealed
                          ? "bg-gradient-to-br from-electric to-teal text-white shadow-[0_10px_20px_-8px_rgba(52,120,246,0.7)]"
                          : "bg-surface text-navy"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="rounded-full bg-surface px-2.5 py-1 text-[0.68rem] font-bold text-muted">
                      {item.engine}
                    </span>
                  </div>
                  <h3 className="text-[1rem] font-extrabold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {item.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Step Spotlight Bar + Replay Control */}
          <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-white px-5 py-4 shadow-xs sm:flex-row sm:items-center sm:px-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-teal">
                Step 0{activeStepData.step} · {activeStepData.engine}
              </span>
              <p className="mt-1 text-sm font-medium text-ink sm:text-[0.95rem]">
                <strong className="font-bold text-navy">
                  {activeStepData.title}:
                </strong>{" "}
                {activeStepData.detail}
              </p>
            </div>
            <button
              type="button"
              onClick={runSequence}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-xl border-[1.5px] border-line bg-surface px-4 py-2 text-sm font-bold text-navy transition-all hover:border-electric hover:bg-white"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Replay journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
