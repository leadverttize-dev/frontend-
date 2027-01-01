import Image from "next/image";
import React from "react";
import { MapPin } from "lucide-react";
import muradButtPortrait from "../../../public/images/murad-butt.png";

export function TrustSection() {
  return (
    <section
      id="story"
      className="border-b border-line bg-surface px-5 py-20 sm:px-7 md:py-28"
    >
      <div className="mx-auto grid max-w-[1040px] grid-cols-1 items-center gap-10 rounded-2xl border border-line bg-card p-6 sm:p-10 lg:grid-cols-12 lg:gap-14">
        {/* Clean Framed Portrait (4 cols) */}
        <div className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:max-w-none">
          <div className="shadow-card-clean relative aspect-[4/4.6] overflow-hidden rounded-2xl border border-line bg-surface">
            <Image
              src={muradButtPortrait}
              alt="Murad Butt, Founder and CEO of Leadvertize"
              fill
              placeholder="blur"
              sizes="(max-width: 1024px) 300px, 32vw"
              className="object-cover object-[center_18%]"
            />
          </div>
          <div className="mt-3.5 text-center lg:text-left">
            <strong className="font-heading block text-base font-bold text-petrol">
              Murad Butt
            </strong>
            <span className="text-xs font-medium text-petrol-muted">
              Founder &amp; CEO, Leadvertize
            </span>
          </div>
        </div>

        {/* Clean Editorial Operator Story (8 cols) */}
        <div className="lg:col-span-8">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-coral-deep">
            Operator-Built
          </span>
          <h2 className="font-heading mt-3 text-[28px] font-bold leading-[1.12] tracking-tight text-petrol md:text-[38px]">
            Built from 8 years inside real estate revenue teams — not from a
            theory.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-petrol-muted">
            After working hands-on with 50 real estate agencies and property
            developers across the UAE, UK, and Pakistan, one bottleneck appeared
            everywhere: teams kept paying for fresh leads while past enquiries
            went cold. Leadvertize productises those field-tested recovery
            workflows into one clean platform.
          </p>

          <blockquote className="font-heading my-6 border-l-2 border-coral pl-4 text-lg font-bold text-petrol sm:text-xl">
            “From managing leads to managing revenue.”
          </blockquote>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-5 text-sm text-petrol-muted">
            <span>
              <strong className="font-heading font-bold text-petrol">50</strong>{" "}
              real estate firms worked with
            </span>
            <span>
              <strong className="font-heading font-bold text-petrol">8 yrs</strong>{" "}
              marketing &amp; RevOps
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-coral" aria-hidden="true" />
              <strong className="font-heading font-bold text-petrol">
                Dubai Pilot
              </strong>{" "}
              → UK &amp; Pakistan
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
