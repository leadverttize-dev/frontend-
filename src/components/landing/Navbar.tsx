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
  { id: "story", label: "Founder", href: "#story" },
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
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex h-[68px] max-w-[1140px] items-center justify-between gap-4 rounded-full border-2 px-4 transition-all duration-200 sm:px-5 ${
          scrolled
            ? "border-petrol/15 bg-white/95 shadow-card-aqua backdrop-blur-md"
            : "border-petrol/10 bg-white/85 backdrop-blur-sm"
        }`}
      >
        <a
          href="#top"
          aria-label="Leadvertize home"
          className="rounded-full pl-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral"
        >
          <BrandLogo compact idSuffix="nav" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-petrol/85 transition-colors hover:bg-aqua-soft hover:text-petrol"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onBookDemo}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-petrol px-5 py-2 text-sm font-bold text-white transition-all hover:bg-petrol-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
          >
            Book a Demo
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-lime text-petrol">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-petrol/15 bg-aqua-soft text-petrol md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="mx-auto mt-2 max-w-[1140px] rounded-3xl border-2 border-petrol/12 bg-white p-4 shadow-petrol md:hidden"
        >
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-bold text-petrol hover:bg-aqua-soft"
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
              className="mt-2 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-petrol px-5 text-sm font-bold text-white"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4 text-lime" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
