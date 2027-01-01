import React from "react";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule bg-limestone py-12">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <a href="#top" aria-label="Leadvertize home">
              <BrandLogo compact idSuffix="footer" />
            </a>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-stone-muted">
              AI-powered Revenue Operations for real estate agencies and property
              developers.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="font-mono-tech flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.12em] text-charcoal"
          >
            <a href="#why" className="transition-colors hover:text-terracotta">
              01. Reality
            </a>
            <a
              href="#how-it-works"
              className="transition-colors hover:text-terracotta"
            >
              02. System
            </a>
            <a href="#story" className="transition-colors hover:text-terracotta">
              03. Operator
            </a>
            <a
              href="#book-demo"
              className="transition-colors hover:text-terracotta"
            >
              Book a Demo
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-rule pt-6 text-xs text-stone-muted sm:flex-row sm:items-center">
          <span className="font-mono-tech text-[0.7rem] uppercase tracking-[0.1em]">
            © {year} Leadvertize · Founded by Murad Butt
          </span>
          <span className="font-editorial text-sm italic text-espresso">
            Turn Missed Opportunities Into Revenue.
          </span>
        </div>
      </div>
    </footer>
  );
}
