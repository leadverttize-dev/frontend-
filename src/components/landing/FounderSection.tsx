import Image from "next/image";
import React from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

export function FounderSection() {
  return (
    <section
      id="founder"
      className="border-t border-stone-line bg-ivory py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column (7 cols): Editorial Story + Metrics + Expansion Strip */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-stone-line bg-white px-3.5 py-1 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-emerald-deep shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-brand" aria-hidden="true" />
              Founder-Led, Operator-Built
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.1] text-obsidian sm:text-4xl lg:text-[2.55rem]">
              Built inside real estate revenue teams —{" "}
              <span className="font-serif font-normal italic tracking-normal text-emerald-deep">
                not from a theory.
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-muted sm:text-[1.03rem]">
              Murad Butt spent 8 years in marketing and Revenue Operations,
              working hands-on with 50 real estate companies across the UK, UAE,
              and Pakistan — running acquisition, lead reactivation, and
              conversion manually, client by client.
            </p>

            <p className="mt-3.5 text-base leading-relaxed text-muted sm:text-[1.03rem]">
              Every agency faced the same leak: paying continuously for new
              leads while past enquiries went cold. Leadvertize turns those
              proven, repeatable RevOps workflows into one AI-powered platform.
            </p>

            {/* Refined Editorial Quote */}
            <blockquote className="my-7 border-l-[3px] border-gold pl-5 font-serif text-2xl italic leading-snug text-obsidian sm:text-[1.75rem]">
              “From managing leads to managing revenue.”
            </blockquote>

            {/* 3 Verified Proof Blocks */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div className="rounded-2xl border border-stone-line bg-white p-4.5 shadow-2xs">
                <strong className="block font-display text-3xl font-extrabold leading-none text-obsidian">
                  <AnimatedCounter target={50} />
                </strong>
                <span className="mt-2 block text-xs font-bold text-obsidian">
                  Real estate firms
                </span>
                <p className="mt-1 text-[0.72rem] leading-relaxed text-muted">
                  Worked with across UK, UAE &amp; Pakistan
                </p>
              </div>

              <div className="rounded-2xl border border-stone-line bg-white p-4.5 shadow-2xs">
                <strong className="block font-display text-3xl font-extrabold leading-none text-obsidian">
                  <AnimatedCounter target={8} suffix=" yrs" />
                </strong>
                <span className="mt-2 block text-xs font-bold text-obsidian">
                  Operator experience
                </span>
                <p className="mt-1 text-[0.72rem] leading-relaxed text-muted">
                  Marketing &amp; Revenue Operations
                </p>
              </div>

              <div className="rounded-2xl border border-stone-line bg-white p-4.5 shadow-2xs">
                <strong className="block font-display text-3xl font-extrabold leading-none text-obsidian">
                  <AnimatedCounter target={4000} formatComma prefix="$" suffix="+" />
                </strong>
                <span className="mt-2 block text-xs font-bold text-obsidian">
                  Monthly milestone
                </span>
                <p className="mt-1 text-[0.72rem] leading-relaxed text-muted">
                  Historical service-led revenue reported by founder — not SaaS MRR
                </p>
              </div>
            </div>

            {/* Integrated Geographic Expansion Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 rounded-2xl border border-stone-line bg-white px-4 py-3 text-xs font-semibold text-obsidian">
              <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-muted">
                <MapPin className="h-3.5 w-3.5 text-emerald-brand" aria-hidden="true" />
                Rollout:
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 font-bold text-emerald-deep ring-1 ring-emerald-500/25">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-brand" />
                Dubai, UAE (Pilot)
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              <span className="rounded-full bg-ivory px-3 py-1 text-obsidian/80 ring-1 ring-stone-line">
                United Kingdom
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              <span className="rounded-full bg-ivory px-3 py-1 text-obsidian/80 ring-1 ring-stone-line">
                Pakistan
              </span>
            </div>
          </div>

          {/* Right Column (5 cols): Editorial Framed Portrait */}
          <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none">
            <div className="shadow-elevated relative aspect-[4/4.7] overflow-hidden rounded-[28px] border border-stone-line bg-ivory-deep">
              <Image
                src="/images/murad-butt.jpg"
                alt="Murad Butt, Founder and CEO of Leadvertize"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-[center_18%]"
              />
              {/* Bottom gradient scrim for legible floating badge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-obsidian/85 via-obsidian/35 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 rounded-2xl border border-white/15 bg-obsidian/75 px-5 py-4 text-white backdrop-blur-md">
                <div>
                  <strong className="block font-display text-lg font-extrabold leading-tight">
                    Murad Butt
                  </strong>
                  <span className="mt-0.5 block text-xs font-medium text-emerald-300">
                    Founder &amp; CEO, Leadvertize
                  </span>
                </div>
                <span className="rounded-full border border-amber-300/35 bg-amber-300/15 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-amber-200">
                  Dubai · UK · PK
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
