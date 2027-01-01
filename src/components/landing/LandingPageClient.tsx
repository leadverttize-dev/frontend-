"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  DEFAULT_LANDING_CONFIG,
  fetchLandingConfig,
  type LandingConfig,
  type PlanInterest,
} from "@/lib/api";
import { BookDemoSection } from "./BookDemoSection";
import { ChatWidget } from "./ChatWidget";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { PlatformSection } from "./PlatformSection";
import { PricingSection } from "./PricingSection";
import { TrustSection } from "./TrustSection";
import { ValueSection } from "./ValueSection";

export function LandingPageClient() {
  const [config, setConfig] = useState<LandingConfig>(DEFAULT_LANDING_CONFIG);
  const [planInterest, setPlanInterest] = useState<PlanInterest>("undecided");

  useEffect(() => {
    let active = true;
    fetchLandingConfig().then((remoteConfig) => {
      if (active) setConfig(remoteConfig);
    });
    return () => {
      active = false;
    };
  }, []);

  const scrollToDemo = useCallback(() => {
    const el = document.getElementById("book-demo");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSelectPlan = useCallback(
    (plan: PlanInterest) => {
      setPlanInterest(plan);
      scrollToDemo();
    },
    [scrollToDemo]
  );

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar onBookDemo={scrollToDemo} />
      <main id="main-content" className="flex-1">
        <HeroSection
          onBookDemo={scrollToDemo}
          pilotCohortLabel={config.pilot.cohortLabel}
        />
        <ValueSection />
        <PlatformSection />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <TrustSection />
        <BookDemoSection
          config={config}
          planInterest={planInterest}
          onPlanInterestChange={setPlanInterest}
        />
      </main>
      <Footer />
      <ChatWidget onBookDemo={scrollToDemo} />
    </div>
  );
}
