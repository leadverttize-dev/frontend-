"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { PRICING_TIERS } from "@/data/landing";
import type { PlanInterest } from "@/lib/api";
import { SectionHeading } from "./SectionHeading";

interface PricingSectionProps {
  onSelectPlan: (plan: PlanInterest) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="border-t border-stone-line bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="Pilot Pricing"
          title="Transparent tiers built to"
          accentWord="scale with your team."
          description="Proposed subscription tiers for pilot validation, paired with hands-on onboarding. Click any plan to pre-select it in your demo booking."
          align="center"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier) => {
            const isFeatured = Boolean(tier.featured);
            return (
              <article
                key={tier.id}
                className={`relative flex flex-col rounded-[24px] border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
                  isFeatured
                    ? "shadow-dark-deck border-obsidian bg-obsidian text-white"
                    : "border-stone-line bg-ivory hover:border-obsidian/30 hover:bg-white hover:shadow-card-soft"
                }`}
              >
                {isFeatured && (
                  <span className="absolute -top-3.5 left-6 rounded-full bg-emerald-400 px-3.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.1em] text-obsidian shadow-sm">
                    Most Popular
                  </span>
                )}

                <h3
                  className={`text-lg font-extrabold ${
                    isFeatured ? "text-white" : "text-obsidian"
                  }`}
                >
                  {tier.name}
                </h3>

                <p
                  className={`mt-2 min-h-[2.8em] text-xs leading-relaxed sm:text-[0.84rem] ${
                    isFeatured ? "text-slate-300" : "text-muted"
                  }`}
                >
                  {tier.audience}
                </p>

                <div
                  className={`mt-5 flex items-baseline gap-1 font-display text-4xl font-extrabold leading-none ${
                    isFeatured ? "text-white" : "text-obsidian"
                  }`}
                >
                  <span>{tier.price}</span>
                  {tier.cadence && (
                    <span
                      className={`font-sans text-xs font-semibold sm:text-sm ${
                        isFeatured ? "text-slate-400" : "text-muted"
                      }`}
                    >
                      {tier.cadence}
                    </span>
                  )}
                </div>

                <ul
                  className={`my-6 flex-1 space-y-3 border-t pt-5 text-xs sm:text-[0.86rem] ${
                    isFeatured
                      ? "border-white/12 text-slate-200"
                      : "border-stone-line text-ink"
                  }`}
                >
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          isFeatured
                            ? "bg-emerald-400/20 text-emerald-300"
                            : "bg-emerald-50 text-emerald-deep"
                        }`}
                      >
                        <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                      </span>
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectPlan(tier.id)}
                  className={`inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all duration-200 ${
                    isFeatured
                      ? "bg-emerald-400 text-obsidian hover:bg-emerald-300"
                      : "border border-stone-line bg-white text-obsidian hover:border-obsidian hover:bg-obsidian hover:text-white"
                  }`}
                >
                  {tier.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>

        <p className="mx-auto mt-8 max-w-[46rem] text-center text-xs leading-relaxed text-muted">
          Pricing shown reflects proposed validation tiers and is confirmed during
          your demo consultation. Assisted onboarding, bespoke CRM integrations,
          and higher-volume AI usage may be scoped separately.
        </p>
      </div>
    </section>
  );
}
