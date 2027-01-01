import Image from "next/image";
import React from "react";
import { TrendingUp } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

export function FounderSection() {
  return (
    <section id="founder" className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
          <div className="shadow-brand relative aspect-[4/4.6] overflow-hidden rounded-[28px] border border-line bg-surface">
            <Image
              src="/images/murad-butt.jpg"
              alt="Murad Butt, Founder and CEO of Leadvertize"
              fill
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="object-cover object-[center_18%]"
              priority={false}
            />
          </div>

          <div className="shadow-brand-sm absolute bottom-5 left-5 right-5 flex items-center gap-3.5 rounded-2xl border border-line bg-white/95 px-5 py-4 backdrop-blur-md">
            <div>
              <strong className="block font-display text-lg font-extrabold leading-tight text-ink">
                Murad Butt
              </strong>
              <span className="text-xs font-semibold text-muted sm:text-sm">
                Founder &amp; CEO, Leadvertize
              </span>
            </div>
            <span
              aria-hidden="true"
              className="ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-teal text-white"
            >
              <TrendingUp className="h-5 w-5" />
            </span>
          </div>
        </div>

        {/* Copy */}
        <div>
          <div className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-teal">
            <span
              className="h-[2.5px] w-7 rounded-full bg-gradient-to-r from-electric to-teal"
              aria-hidden="true"
            />
            <span>Founder-Led, Operator-Built</span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] text-ink sm:text-4xl lg:text-[2.55rem]">
            Built from years inside real estate revenue teams — not from a theory.
          </h2>

          <p className="mt-5 text-base leading-relaxed text-muted sm:text-[1.04rem]">
            Murad Butt spent 8 years in marketing and Revenue Operations, working
            hands-on with 50 real estate companies across the UK, UAE, and
            Pakistan — running client acquisition, lead generation, reactivation,
            and conversion manually, client by client.
          </p>

          <p className="mt-4 text-base leading-relaxed text-muted sm:text-[1.04rem]">
            The same bottleneck appeared everywhere: agencies and developers kept
            paying for leads, then struggled to engage, nurture, and convert them
            consistently. Leadvertize productises those proven, repeatable
            workflows into one AI-powered platform.
          </p>

          <blockquote className="my-7 border-l-4 border-teal pl-5 font-display text-lg font-bold leading-snug text-navy sm:text-xl">
            “From managing leads to managing revenue.”
          </blockquote>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-line bg-surface p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-brand-sm">
              <strong className="block font-display text-3xl font-extrabold leading-none text-navy">
                <AnimatedCounter target={50} />
              </strong>
              <span className="mt-2 block text-xs font-bold text-ink sm:text-[0.84rem]">
                Real estate companies
              </span>
              <p className="mt-1.5 text-[0.74rem] leading-relaxed text-muted">
                Worked with across the UK, UAE, and Pakistan
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-brand-sm">
              <strong className="block font-display text-3xl font-extrabold leading-none text-navy">
                <AnimatedCounter target={8} suffix=" yrs" />
              </strong>
              <span className="mt-2 block text-xs font-bold text-ink sm:text-[0.84rem]">
                Founder experience
              </span>
              <p className="mt-1.5 text-[0.74rem] leading-relaxed text-muted">
                Hands-on marketing &amp; Revenue Operations
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-brand-sm">
              <strong className="block font-display text-3xl font-extrabold leading-none text-navy">
                <AnimatedCounter target={4000} formatComma prefix="$" suffix="+" />
              </strong>
              <span className="mt-2 block text-xs font-bold text-ink sm:text-[0.84rem]">
                Monthly milestone
              </span>
              <p className="mt-1.5 text-[0.74rem] leading-relaxed text-muted">
                Historical service-led revenue reported by the founder — not Leadvertize SaaS MRR
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
