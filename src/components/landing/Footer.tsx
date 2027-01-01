import React from "react";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface py-12">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-7">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <a href="#top" aria-label="Leadvertize home">
              <BrandLogo compact />
            </a>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-petrol-muted sm:text-sm">
              AI-powered Revenue Operations for real estate agencies and property
              developers.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-petrol-muted"
          >
            <a href="#product" className="transition-colors hover:text-petrol">
              Product
            </a>
            <a href="#why" className="transition-colors hover:text-petrol">
              Why Leadvertize
            </a>
            <a
              href="#how-it-works"
              className="transition-colors hover:text-petrol"
            >
              How It Works
            </a>
            <a href="#pricing" className="transition-colors hover:text-petrol">
              Pricing
            </a>
            <a href="#story" className="transition-colors hover:text-petrol">
              Founder
            </a>
            <a
              href="#book-demo"
              className="transition-colors hover:text-petrol"
            >
              Book a Demo
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 text-xs text-petrol-subtle sm:flex-row sm:items-center">
          <span>© {year} Leadvertize. Founded by Murad Butt.</span>
          <span>Turn Missed Opportunities Into Revenue.</span>
        </div>
      </div>
    </footer>
  );
}
