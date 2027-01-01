"use client";

import React, { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onBookDemo: () => void;
}

const LINKS = [
  { id: "why", label: "01. Reality", href: "#why" },
  { id: "how-it-works", label: "02. System", href: "#how-it-works" },
  { id: "story", label: "03. Operator", href: "#story" },
];

export function Navbar({ onBookDemo }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-limestone/92 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1220px] items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#top"
          aria-label="Leadvertize home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
        >
          <BrandLogo idSuffix="masthead" />
        </a>

        {/* Editorial Numbered Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="font-mono-tech text-xs font-medium uppercase tracking-[0.12em] text-charcoal underline-offset-8 transition-colors hover:text-terracotta hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <span className="font-mono-tech hidden items-center gap-2 text-[0.7rem] uppercase tracking-[0.12em] text-stone-muted lg:inline-flex">
            <span
              className="animate-pulse-clay h-2 w-2 rounded-full bg-terracotta"
              aria-hidden="true"
            />
            DXB Pilot Open
          </span>

          <button
            type="button"
            onClick={onBookDemo}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 bg-espresso px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-paper transition-colors hover:bg-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
          >
            Book a Demo
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-rule bg-paper text-espresso md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-rule bg-paper px-5 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-rule">
            {LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono-tech py-3.5 text-xs uppercase tracking-[0.14em] text-espresso"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookDemo();
                }}
                className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 bg-espresso px-5 text-xs font-semibold uppercase tracking-[0.12em] text-paper"
              >
                Book a Demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
