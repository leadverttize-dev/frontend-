import Image from "next/image";
import React from "react";
import { MapPin } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

export function TrustSection() {
  return (
    <section id="story" className="border-b border-hairline bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-6">
        <div className="shadow-card-clean grid grid-cols-1 items-center gap-8 rounded-2xl border border-hairline bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait (4 cols) */}
          <div className="mx-auto w-full max-w-[280px] lg:col-span-4 lg:max-w-none">
            <div className="relative aspect-[4/4.5] overflow-hidden rounded-xl border border-hairline bg-surface">
              <Image
                src="/images/murad-butt.jpg"
                alt="Murad Butt, Founder and CEO of Leadvertize"
                fill
                sizes="(max-width: 1024px) 280px, 30vw"
                className="object-cover object-[center_18%]"
              />
            </div>
            <div className="mt-3 text-center lg:text-left">
              <strong className="block font-display text-sm font-bold text-carbon">
                Murad Butt
              </strong>
              <span className="text-xs font-medium text-slate-subtle">
                Founder &amp; CEO, Leadvertize
              </span>
            </div>
          </div>

          {/* Concise Story (8 cols) */}
          <div className="lg:col-span-8">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">
              Built By Operators
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold leading-tight text-carbon sm:text-3xl">
              Productising 8 years of real estate Revenue Operations into one
              platform.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-body sm:text-base">
              After working hands-on with 50 real estate agencies and developers
              across the UAE, UK, and Pakistan, one pattern stood out: teams
              kept spending on new leads while thousands of past enquiries went
              cold. Leadvertize turns that proven recovery workflow into
              software — with full human oversight.
            </p>

            <blockquote className="my-5 border-l-2 border-cobalt pl-4 font-display text-lg font-bold text-carbon">
              “From managing leads to managing revenue.”
            </blockquote>

            <div className="grid grid-cols-3 gap-4 border-t border-hairline pt-5">
              <div>
                <strong className="block font-display text-2xl font-extrabold text-carbon sm:text-3xl">
                  <AnimatedCounter target={50} />
                </strong>
                <span className="mt-1 block text-xs font-medium text-slate-subtle">
                  Real estate firms worked with
                </span>
              </div>
              <div>
                <strong className="block font-display text-2xl font-extrabold text-carbon sm:text-3xl">
                  <AnimatedCounter target={8} suffix=" yrs" />
                </strong>
                <span className="mt-1 block text-xs font-medium text-slate-subtle">
                  Marketing &amp; RevOps experience
                </span>
              </div>
              <div>
                <strong className="inline-flex items-center gap-1 font-display text-lg font-extrabold text-carbon sm:text-2xl">
                  <MapPin className="h-4 w-4 shrink-0 text-teal sm:h-5 sm:w-5" aria-hidden="true" />
                  Dubai
                </strong>
                <span className="mt-1 block text-xs font-medium text-slate-subtle">
                  Pilot launch → UK &amp; Pakistan next
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
