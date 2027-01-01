import React from "react";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-petrol py-12 text-aqua/85">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <a href="#top" aria-label="Leadvertize home">
              <BrandLogo compact tone="dark" idSuffix="footer" />
            </a>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-aqua/75 sm:text-sm">
              AI-powered Revenue Operations for real estate agencies and property
              developers.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-bold text-white"
          >
            <a href="#why" className="transition-colors hover:text-lime">
              Why Leadvertize
            </a>
            <a
              href="#how-it-works"
              className="transition-colors hover:text-lime"
            >
              How It Works
            </a>
            <a href="#story" className="transition-colors hover:text-lime">
              Founder
            </a>
            <a href="#book-demo" className="transition-colors hover:text-lime">
              Book a Demo
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/12 pt-6 text-xs text-aqua/70 sm:flex-row sm:items-center">
          <span>© {year} Leadvertize. Founded by Murad Butt.</span>
          <span className="font-heading font-bold text-lime">
            Turn Missed Opportunities Into Revenue.
          </span>
        </div>
      </div>
    </footer>
  );
}
