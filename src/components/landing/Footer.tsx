import React from "react";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-white py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          <div className="max-w-sm">
            <a href="#top" aria-label="Leadvertize home">
              <BrandLogo compact idSuffix="footer" />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              AI-powered Revenue Operations for real estate agencies and property
              developers. Turn missed opportunities into revenue.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:gap-16">
            <div>
              <h4 className="font-display text-sm font-extrabold text-navy">
                Platform
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>
                  <a href="#engines" className="transition-colors hover:text-electric">
                    Five Engines
                  </a>
                </li>
                <li>
                  <a href="#workflow" className="transition-colors hover:text-electric">
                    Workflow
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="transition-colors hover:text-electric">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#roadmap" className="transition-colors hover:text-electric">
                    Roadmap
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-extrabold text-navy">
                Company
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>
                  <a href="#problem" className="transition-colors hover:text-electric">
                    The Problem
                  </a>
                </li>
                <li>
                  <a href="#founder" className="transition-colors hover:text-electric">
                    Founder
                  </a>
                </li>
                <li>
                  <a href="#book-demo" className="transition-colors hover:text-electric">
                    Book a Demo
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-extrabold text-navy">
                Markets
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>
                  <a href="#top" className="transition-colors hover:text-electric">
                    Dubai, UAE
                  </a>
                </li>
                <li>
                  <a href="#roadmap" className="transition-colors hover:text-electric">
                    United Kingdom
                  </a>
                </li>
                <li>
                  <a href="#roadmap" className="transition-colors hover:text-electric">
                    Pakistan
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:text-sm">
          <span>© {year} Leadvertize. Founded by Murad Butt.</span>
          <span>From managing leads to managing revenue.</span>
        </div>
      </div>
    </footer>
  );
}
