import React from "react";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-obsidian py-14 text-slate-300">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          <div className="max-w-sm">
            <a href="#top" aria-label="Leadvertize home">
              <BrandLogo compact tone="dark" idSuffix="footer" />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              AI-powered Revenue Operations for real estate agencies and property
              developers. Turn missed opportunities into revenue.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:gap-16">
            <div>
              <h4 className="font-display text-sm font-extrabold text-white">
                Platform
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#engines" className="transition-colors hover:text-emerald-300">
                    Five Engines
                  </a>
                </li>
                <li>
                  <a href="#workflow" className="transition-colors hover:text-emerald-300">
                    Workflow
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="transition-colors hover:text-emerald-300">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#roadmap" className="transition-colors hover:text-emerald-300">
                    Roadmap
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-extrabold text-white">
                Company
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#problem" className="transition-colors hover:text-emerald-300">
                    The Bottleneck
                  </a>
                </li>
                <li>
                  <a href="#founder" className="transition-colors hover:text-emerald-300">
                    Founder
                  </a>
                </li>
                <li>
                  <a href="#book-demo" className="transition-colors hover:text-emerald-300">
                    Book a Demo
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-extrabold text-white">
                Markets
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#top" className="transition-colors hover:text-emerald-300">
                    Dubai, UAE
                  </a>
                </li>
                <li>
                  <a href="#founder" className="transition-colors hover:text-emerald-300">
                    United Kingdom
                  </a>
                </li>
                <li>
                  <a href="#founder" className="transition-colors hover:text-emerald-300">
                    Pakistan
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:text-sm">
          <span>© {year} Leadvertize. Founded by Murad Butt.</span>
          <span className="font-serif text-base italic text-emerald-300/90">
            From managing leads to managing revenue.
          </span>
        </div>
      </div>
    </footer>
  );
}
