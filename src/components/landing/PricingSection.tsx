"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";
import type { PlanInterest } from "@/lib/api";

interface PricingSectionProps {
  onSelectPlan: (plan: PlanInterest) => void;
}

interface PricingPlan {
  id: Exclude<PlanInterest, "undecided">;
  name: string;
  blurb: string;
  price: string;
  period: string;
  cta: string;
  badge?: string;
  featured?: boolean;
  features: string[];
}

const PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    blurb: "For smaller agencies starting with lead reactivation.",
    price: "$149",
    period: "/month",
    cta: "Enquire about Starter",
    features: [
      "Lead import & segmentation",
      "AI reactivation campaigns",
      "Automated follow-up",
      "Assisted onboarding",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    blurb: "For growing teams adding content and AI conversations.",
    price: "$299",
    period: "/month",
    cta: "Enquire about Growth",
    badge: "Most Popular",
    featured: true,
    features: [
      "Everything in Starter",
      "Authority & content engine",
      "AI Sales Agent & qualification",
      "Appointment booking",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    blurb: "For developers and larger agencies running full RevOps.",
    price: "$599",
    period: "/month",
    cta: "Enquire about Professional",
    features: [
      "Everything in Growth",
      "Prospecting & outreach engine",
      "Revenue dashboard & analytics",
      "Priority implementation support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    blurb: "For groups needing custom integrations and volume.",
    price: "Custom",
    period: "",
    cta: "Talk to Us",
    features: [
      "Everything in Professional",
      "Enterprise CRM integrations",
      "Higher-volume AI usage",
      "Advanced automation packages",
    ],
  },
];

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="border-t border-line bg-surface px-5 py-20 sm:px-7 md:py-28"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto max-w-[700px] text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-coral-deep">
            Pricing
          </span>
          <h2 className="font-heading mt-3 text-[28px] font-bold leading-[1.1] tracking-tight text-petrol md:text-[40px] lg:text-[44px]">
            Simple subscription pricing, built to scale with your pipeline.
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-petrol-muted sm:text-base">
            Proposed pricing for validation, with assisted onboarding and
            implementation. Final plans confirmed during your demo conversation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {PLANS.map((plan) => {
            const featured = Boolean(plan.featured);
            return (
              <article
                key={plan.id}
                aria-labelledby={`plan-${plan.id}-name`}
                className={`relative flex flex-col rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 ${
                  featured
                    ? "border-petrol bg-card shadow-window ring-1 ring-petrol/10"
                    : "border-line bg-card shadow-card-clean hover:border-petrol/25"
                }`}
              >
                {plan.badge && (
                  <span className="font-heading absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-petrol-fixed px-3.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-lime shadow-card-clean">
                    {plan.badge}
                  </span>
                )}

                <h3
                  id={`plan-${plan.id}-name`}
                  className="font-heading text-lg font-bold text-petrol"
                >
                  {plan.name}
                </h3>
                <p className="mt-1.5 min-h-[2.5rem] text-xs leading-relaxed text-petrol-muted">
                  {plan.blurb}
                </p>

                <div className="mt-5 flex items-baseline gap-1.5">
                  <strong className="font-heading text-[2rem] font-bold leading-none tracking-tight text-petrol">
                    {plan.price}
                  </strong>
                  {plan.period && (
                    <span className="text-xs font-medium text-petrol-muted">
                      {plan.period}
                    </span>
                  )}
                </div>

                <ul className="mt-6 space-y-3 border-t border-line pt-5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-petrol"
                    >
                      <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-lime-soft text-petrol">
                        <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.id)}
                    className={`inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral ${
                      featured
                        ? "bg-petrol-fixed text-white hover:bg-petrol-fixed-soft"
                        : "border border-line bg-inner text-petrol hover:border-petrol/30"
                    }`}
                  >
                    {plan.cta}
                    {featured && (
                      <ArrowRight
                        className="h-4 w-4 text-lime"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mx-auto mt-10 max-w-[720px] text-center text-xs leading-relaxed text-petrol-subtle">
          Prices shown are proposed for validation and may change as the
          platform rolls out. Onboarding, implementation and higher-volume AI
          usage may be priced separately.
        </p>
      </div>
    </section>
  );
}
