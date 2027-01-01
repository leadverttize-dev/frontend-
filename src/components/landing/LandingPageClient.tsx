"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  DEFAULT_LANDING_CONFIG,
  fetchLandingConfig,
  type LandingConfig,
  type PlanInterest,
} from "@/lib/api";
import { BookDemoSection } from "./BookDemoSection";
import { EnginesSection } from "./EnginesSection";
import { Footer } from "./Footer";
import { FounderSection } from "./FounderSection";
import { HeroSection } from "./HeroSection";
import { MarketsStrip } from "./MarketsStrip";
import { Navbar } from "./Navbar";
import { PricingSection } from "./PricingSection";
import { ProblemSection } from "./ProblemSection";
import { RoadmapSection } from "./RoadmapSection";
import { WorkflowSection } from "./WorkflowSection";

export function LandingPageClient() {
  const [config, setConfig] = useState<LandingConfig>(DEFAULT_LANDING_CONFIG);
  const [selectedPlan, setSelectedPlan] = useState<PlanInterest>("undecided");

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
      setSelectedPlan(plan);
      scrollToDemo();
    },
    [scrollToDemo]
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar onBookDemo={scrollToDemo} />
      <main id="main-content" className="flex-1">
        <HeroSection
          onBookDemo={scrollToDemo}
          pilotCohortLabel={config.pilot.cohortLabel}
        />
        <MarketsStrip />
        <ProblemSection />
        <EnginesSection />
        <WorkflowSection />
        <FounderSection />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <RoadmapSection />
        <BookDemoSection
          config={config}
          selectedPlan={selectedPlan}
          onPlanChange={setSelectedPlan}
        />
      </main>
      <Footer />
    </div>
  );
}
