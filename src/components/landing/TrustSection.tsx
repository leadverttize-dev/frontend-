import Image from "next/image";
import React from "react";
import { AnimatedCounter } from "./AnimatedCounter";

export function TrustSection() {
  return (
    <section
      id="story"
      className="border-b border-rule bg-limestone py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Monocle-style Framed Editorial Portrait (5 cols) */}
          <div className="mx-auto w-full max-w-[380px] lg:col-span-5 lg:max-w-none">
            <div className="border border-espresso/15 bg-paper p-3 shadow-folio">
              <div className="relative aspect-[4/4.6] overflow-hidden bg-sand">
                <Image
                  src="/images/murad-butt.jpg"
                  alt="Murad Butt, Founder and CEO of Leadvertize"
                  fill
                  sizes="(max-width: 1024px) 380px, 38vw"
                  className="object-cover object-[center_18%]"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2 border-t border-rule pt-2.5">
                <span className="font-mono-tech text-[0.65rem] uppercase tracking-[0.12em] text-stone-muted">
                  FIG. 01 — MURAD BUTT
                </span>
                <span className="font-mono-tech text-[0.65rem] uppercase tracking-[0.12em] text-terracotta">
                  FOUNDER &amp; CEO
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Feature Story (7 cols) */}
          <div className="lg:col-span-7 lg:pt-4">
            <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-terracotta">
              03 / The Operator
            </span>

            <h2 className="font-editorial mt-4 text-3xl font-medium leading-[1.08] tracking-[-0.025em] text-espresso sm:text-[2.6rem]">
              Built from eight years inside real estate revenue teams —{" "}
              <span className="italic">not from a slide deck.</span>
            </h2>

            <blockquote className="font-editorial my-7 border-l-2 border-terracotta pl-6 text-2xl italic leading-snug text-espresso sm:text-[2rem]">
              “From managing leads to managing revenue.”
            </blockquote>

            <p className="text-base leading-[1.8] text-charcoal">
              Murad Butt worked directly alongside 50 real estate agencies and
              property developers across the UAE, United Kingdom, and Pakistan —
              building acquisition, lead reactivation, and conversion pipelines
              by hand. Leadvertize productises those field-tested workflows into
              one disciplined software system.
            </p>

            {/* Hairline 3-Column Architectural Ledger */}
            <div className="mt-9 grid grid-cols-3 divide-x divide-rule border-y border-rule py-6">
              <div className="pr-4 sm:pr-6">
                <strong className="font-editorial block text-3xl font-semibold text-espresso sm:text-4xl">
                  <AnimatedCounter target={50} />
                </strong>
                <span className="font-mono-tech mt-1.5 block text-[0.66rem] uppercase tracking-[0.1em] text-stone-muted">
                  Real estate firms
                </span>
              </div>
              <div className="px-4 sm:px-6">
                <strong className="font-editorial block text-3xl font-semibold text-espresso sm:text-4xl">
                  <AnimatedCounter target={8} suffix=" yrs" />
                </strong>
                <span className="font-mono-tech mt-1.5 block text-[0.66rem] uppercase tracking-[0.1em] text-stone-muted">
                  Marketing &amp; RevOps
                </span>
              </div>
              <div className="pl-4 sm:pl-6">
                <strong className="font-editorial block text-2xl font-semibold text-terracotta sm:text-3xl">
                  Dubai
                </strong>
                <span className="font-mono-tech mt-1.5 block text-[0.66rem] uppercase tracking-[0.1em] text-stone-muted">
                  Pilot → UK &amp; PK
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
