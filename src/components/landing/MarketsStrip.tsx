import React from "react";
import { ArrowRight } from "lucide-react";

export function MarketsStrip() {
  return (
    <div className="border-y border-line bg-white py-6">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-5 gap-y-3 px-5 text-center sm:px-6">
        <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted sm:text-[0.82rem]">
          Built for real estate teams, launching in
        </span>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/8 px-3.5 py-1.5 font-display text-sm font-extrabold text-navy">
            <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
            Dubai, UAE
            <span className="rounded-full bg-teal px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-white">
              Pilot Active
            </span>
          </span>

          <ArrowRight className="h-4 w-4 text-electric" aria-hidden="true" />

          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-display text-sm font-bold text-navy/85">
            <span className="h-2 w-2 rounded-full bg-[#B7CCE5]" aria-hidden="true" />
            United Kingdom
          </span>

          <ArrowRight className="h-4 w-4 text-electric" aria-hidden="true" />

          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-display text-sm font-bold text-navy/85">
            <span className="h-2 w-2 rounded-full bg-[#B7CCE5]" aria-hidden="true" />
            Pakistan
          </span>
        </div>
      </div>
    </div>
  );
}
