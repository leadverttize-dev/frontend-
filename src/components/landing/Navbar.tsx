"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onBookDemo: () => void;
}

const LINKS = [
  { id: "why", label: "Why Leadvertize", href: "#why" },
  { id: "how-it-works", label: "How It Works", href: "#how-it-works" },
  { id: "story", label: "About", href: "#story" },
];

export function Navbar({ onBookDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-white/92 shadow-[0_8px_28px_-18px_rgba(20,58,120,0.22)] backdrop-blur-md"
          : "border-b border-transparent bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1140px] items-center justify-between gap-6 px-5 sm:px-6">
        <a
          href="#top"
          aria-label="Leadvertize home"
          className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
        >
          <BrandLogo idSuffix="header" />
        </a>

        {/* Clean, minimal navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-2 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-ink/80 transition-colors hover:bg-mist hover:text-brand-navy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onBookDemo}
            className="bg-logo-cta inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white shadow-[0_12px_26px_-10px_rgba(47,118,246,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-10px_rgba(47,118,246,0.75)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            Book a Demo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-white text-brand-navy md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-line bg-white px-5 pb-5 pt-3 shadow-lg md:hidden"
        >
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-3 text-sm font-semibold text-ink hover:bg-mist"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookDemo();
              }}
              className="bg-logo-cta mt-2 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
