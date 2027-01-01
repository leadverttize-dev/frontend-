import React from "react";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-mist py-12">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <a href="#top" aria-label="Leadvertize home">
              <BrandLogo compact idSuffix="footer" />
            </a>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-muted sm:text-sm">
              AI-powered Revenue Operations for real estate agencies and property
              developers.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-muted"
          >
            <a href="#why" className="transition-colors hover:text-brand-blue">
              Why Leadvertize
            </a>
            <a
              href="#how-it-works"
              className="transition-colors hover:text-brand-blue"
            >
              How It Works
            </a>
            <a href="#story" className="transition-colors hover:text-brand-blue">
              About
            </a>
            <a
              href="#book-demo"
              className="transition-colors hover:text-brand-blue"
            >
              Book a Demo
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <span>© {year} Leadvertize. Founded by Murad Butt.</span>
          <span>Turn Missed Opportunities Into Revenue.</span>
        </div>
      </div>
    </footer>
  );
}
