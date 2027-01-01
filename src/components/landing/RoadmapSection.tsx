import React from "react";
import { ROADMAP_STAGES } from "@/data/landing";
import { SectionHeading } from "./SectionHeading";

export function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="border-t border-stone-line bg-ivory py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="Rollout Roadmap"
          title="Validating the core workflow first,"
          accentWord="then expanding."
          description="Starting with five pilot agencies in Dubai to prove lead reactivation and appointment booking before scaling across the UK and Pakistan."
        />

        <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ROADMAP_STAGES.map((item) => {
            const isActive = item.status === "active";
            return (
              <article
                key={item.stage}
                className={`relative flex flex-col rounded-2xl border p-5 transition-all ${
                  isActive
                    ? "border-emerald-500/45 bg-white shadow-card-soft ring-1 ring-emerald-500/15"
                    : "border-stone-line bg-white/70 hover:bg-white"
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl font-display text-sm font-extrabold ${
                      isActive
                        ? "bg-obsidian text-emerald-300"
                        : "bg-ivory-deep text-obsidian"
                    }`}
                  >
                    0{item.stage}
                  </span>
                  {isActive && (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider text-emerald-deep ring-1 ring-emerald-500/25">
                      Now
                    </span>
                  )}
                </div>

                <span className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">
                  {item.label}
                </span>
                <h3 className="mt-1 text-base font-extrabold text-obsidian">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
