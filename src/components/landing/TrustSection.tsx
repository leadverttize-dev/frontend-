import Image from "next/image";
import React from "react";
import { MapPin } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

export function TrustSection() {
  return (
    <section id="story" className="bg-aqua py-10 lg:py-16">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
        <div className="shadow-card-aqua grid grid-cols-1 items-center gap-8 rounded-[32px] bg-white p-7 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
          {/* Portrait (4 cols) */}
          <div className="mx-auto w-full max-w-[270px] lg:col-span-4 lg:max-w-none">
            <div className="relative aspect-square overflow-hidden rounded-full border-4 border-lime bg-aqua-soft shadow-card-aqua">
              <Image
                src="/images/murad-butt.jpg"
                alt="Murad Butt, Founder and CEO of Leadvertize"
                fill
                sizes="(max-width: 1024px) 270px, 30vw"
                className="object-cover object-[center_18%]"
              />
            </div>
            <div className="mt-4 text-center">
              <strong className="font-heading block text-lg font-bold text-petrol">
                Murad Butt
              </strong>
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-coral-deep">
                Founder &amp; CEO, Leadvertize
              </span>
            </div>
          </div>

          {/* Concise Story (8 cols) */}
          <div className="lg:col-span-8">
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-coral-deep">
              Founder-Led, Operator-Built
            </span>
            <h2 className="font-heading mt-2.5 text-2xl font-bold leading-tight text-petrol sm:text-3xl lg:text-[2.2rem]">
              Built from 8 years inside real estate revenue teams — not from a
              theory.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-petrol-muted sm:text-base">
              After working hands-on with 50 real estate agencies and property
              developers across the UAE, UK, and Pakistan, one pattern stood
              out: teams kept paying for new leads while past enquiries sat
              cold. Leadvertize productises those field-tested recovery
              workflows into one AI-powered platform.
            </p>

            <blockquote className="font-heading my-5 inline-block rounded-2xl bg-lime px-5 py-3 text-lg font-bold text-petrol">
              “From managing leads to managing revenue.”
            </blockquote>

            <div className="mt-2 grid grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-2xl bg-aqua-soft p-4">
                <strong className="font-heading block text-2xl font-bold text-petrol sm:text-3xl">
                  <AnimatedCounter target={50} />
                </strong>
                <span className="mt-1 block text-xs font-semibold text-petrol-muted">
                  Real estate firms worked with
                </span>
              </div>
              <div className="rounded-2xl bg-aqua-soft p-4">
                <strong className="font-heading block text-2xl font-bold text-petrol sm:text-3xl">
                  <AnimatedCounter target={8} suffix=" yrs" />
                </strong>
                <span className="mt-1 block text-xs font-semibold text-petrol-muted">
                  Marketing &amp; RevOps experience
                </span>
              </div>
              <div className="rounded-2xl bg-aqua-soft p-4">
                <strong className="font-heading inline-flex items-center gap-1 text-xl font-bold text-petrol sm:text-2xl">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-coral-deep sm:h-5 sm:w-5"
                    aria-hidden="true"
                  />
                  Dubai
                </strong>
                <span className="mt-1 block text-xs font-semibold text-petrol-muted">
                  Pilot launch → UK &amp; PK next
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
