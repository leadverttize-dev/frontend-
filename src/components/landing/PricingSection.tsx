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
    <section id="pricing" className="bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple subscription pricing, built to scale with your pipeline"
          description="Proposed subscription tiers for pilot validation, paired with assisted onboarding and implementation. Final commercial terms are confirmed during your demo."
          align="center"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`relative flex flex-col rounded-[24px] border-[1.5px] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-brand ${
                tier.featured
                  ? "border-electric bg-gradient-to-b from-[#EFF5FE] via-white to-white shadow-brand-sm"
                  : "border-line bg-white hover:border-[#BCD2EF]"
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-electric to-teal px-4 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.09em] text-white shadow-[0_10px_22px_-8px_rgba(52,120,246,0.75)]">
                  Most Popular
                </span>
              )}

              <h3 className="text-lg font-extrabold text-ink">{tier.name}</h3>
              <p className="mt-2 min-h-[2.8em] text-sm leading-relaxed text-muted">
                {tier.audience}
              </p>

              <div className="mt-5 flex items-baseline gap-1 font-display text-4xl font-extrabold leading-none text-navy">
                <span>{tier.price}</span>
                {tier.cadence && (
                  <span className="font-sans text-sm font-semibold text-muted">
                    {tier.cadence}
                  </span>
                )}
              </div>

              <ul className="my-6 flex-1 space-y-3 border-t border-line pt-5 text-sm text-ink">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/14 text-teal">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectPlan(tier.id)}
                className={`inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all duration-200 ${
                  tier.featured
                    ? "bg-brand-gradient text-white shadow-[0_14px_26px_-12px_rgba(52,120,246,0.68)] hover:-translate-y-0.5 hover:shadow-[0_18px_32px_-12px_rgba(52,120,246,0.78)]"
                    : "border-[1.5px] border-line bg-white text-navy hover:-translate-y-0.5 hover:border-electric hover:shadow-brand-sm"
                }`}
              >
                {tier.ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-[46rem] text-center text-xs leading-relaxed text-muted sm:text-sm">
          Prices shown are proposed hypotheses for pilot validation and may adjust
          prior to general commercial release. Assisted onboarding, custom CRM
          implementation, and higher-volume AI usage may be scoped separately.
        </p>
      </div>
    </section>
  );
}
