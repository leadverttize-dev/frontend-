"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  onBookDemo: () => void;
}

const LOGIN_URL = process.env.NEXT_PUBLIC_LOGIN_URL || "/login";

const LINKS = [
  { id: "product", label: "Product", href: "#product" },
  { id: "why", label: "Why Leadvertize", href: "#why" },
  { id: "how-it-works", label: "How It Works", href: "#how-it-works" },
  { id: "story", label: "Founder", href: "#story" },
];

export function Navbar({ onBookDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-surface/92 py-3 shadow-[0_6px_24px_-16px_rgba(11,32,39,0.14)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent py-4 lg:py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1140px] items-center justify-between gap-6 px-5 sm:px-7">
        <a
          href="#top"
          aria-label="Leadvertize home"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-petrol"
        >
          <BrandLogo compact />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-petrol-muted transition-colors hover:text-petrol"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          <a
            href={LOGIN_URL}
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-line bg-card px-4 py-2 text-sm font-semibold text-petrol transition-colors hover:border-petrol/25 hover:bg-aqua-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
          >
            Log In
          </a>
          <button
            type="button"
            onClick={onBookDemo}
            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-petrol-fixed px-4.5 py-2 text-sm font-semibold text-white transition-all hover:bg-petrol-fixed-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral dark:bg-lime dark:text-petrol-fixed dark:hover:bg-lime/90"
          >
            Book a Demo
            <ArrowRight
              className="h-3.5 w-3.5 text-lime dark:text-petrol-fixed"
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-line bg-card text-petrol md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="mx-5 mt-3 rounded-2xl border border-line bg-card p-4 shadow-window md:hidden"
        >
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-petrol hover:bg-surface"
              >
                {link.label}
              </a>
            ))}
            <a
              href={LOGIN_URL}
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-line bg-inner px-4 py-2.5 text-sm font-semibold text-petrol transition-colors hover:bg-aqua-wash"
            >
              Log In
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookDemo();
              }}
              className="mt-2 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-petrol-fixed px-4 py-2.5 text-sm font-semibold text-white dark:bg-lime dark:text-petrol-fixed"
            >
              Book a Demo
              <ArrowRight
                className="h-4 w-4 text-lime dark:text-petrol-fixed"
                aria-hidden="true"
              />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
