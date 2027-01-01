import React from "react";
import { ROADMAP_STAGES } from "@/data/landing";
import { SectionHeading } from "./SectionHeading";

export function RoadmapSection() {
  return (
    <section id="roadmap" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="Roadmap"
          title="Validating the core workflow first, then scaling"
          description="Our immediate focus is proving lead reactivation and appointment booking with our first cohort of real estate agencies in Dubai — before expanding across the UK, Pakistan, and additional capabilities."
        />

        <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {/* Connecting gradient rail on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[5%] right-[5%] top-[27px] hidden h-[3px] rounded-full bg-gradient-to-r from-electric via-teal/60 to-line lg:block"
          />

          {ROADMAP_STAGES.map((item) => {
            const isActive = item.status === "active";
            return (
              <article
                key={item.stage}
                className="group relative flex flex-col"
              >
                <div
                  className={`relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border-[1.5px] font-display text-lg font-extrabold transition-all duration-300 group-hover:-translate-y-1 ${
                    isActive
                      ? "bg-brand-gradient border-transparent text-white shadow-[0_14px_26px_-10px_rgba(52,120,246,0.75)]"
                      : "border-line bg-white text-navy shadow-brand-sm group-hover:border-electric"
                  }`}
                >
                  {item.stage}
                </div>

                <span
                  className={`text-[0.72rem] font-extrabold uppercase tracking-[0.13em] ${
                    isActive ? "text-electric" : "text-teal"
                  }`}
                >
                  {item.label}
                </span>
                <h3 className="mt-1.5 text-[1.06rem] font-extrabold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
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
