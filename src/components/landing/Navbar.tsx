"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/landing";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onBookDemo: () => void;
}

export function Navbar({ onBookDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex h-[66px] max-w-[1160px] items-center justify-between gap-4 rounded-2xl border px-4 transition-all duration-300 sm:px-5 ${
          scrolled
            ? "border-stone-line/95 bg-white/90 shadow-[0_14px_38px_-18px_rgba(11,18,21,0.22)] backdrop-blur-lg"
            : "border-stone-line/70 bg-white/80 backdrop-blur-md"
        }`}
      >
        <a
          href="#top"
          aria-label="Leadvertize home"
          className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-brand"
        >
          <BrandLogo compact idSuffix="floating-nav" />
        </a>

        {/* Centered Pill Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 rounded-full border border-stone-line/80 bg-ivory/80 p-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-[0.86rem] font-semibold transition-all ${
                  isActive
                    ? "bg-obsidian text-white shadow-2xs"
                    : "text-ink/80 hover:bg-white hover:text-obsidian"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Primary Action */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={onBookDemo}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-obsidian px-4.5 py-2 text-[0.88rem] font-bold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-brand"
          >
            Book a Demo
            <ArrowUpRight className="h-4 w-4 text-emerald-300" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-stone-line bg-ivory text-obsidian transition-colors hover:bg-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="mx-auto mt-2 max-w-[1160px] rounded-2xl border border-stone-line bg-white p-4 shadow-elevated lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-ivory hover:text-obsidian"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookDemo();
              }}
              className="mt-2 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-obsidian px-5 py-3 text-sm font-bold text-white"
            >
              Book a Demo
              <ArrowUpRight className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
