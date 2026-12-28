/**
 * how-it-works/index.tsx
 *
 * Component-based architecture for the /how-it-works route:
 * 1. HowItWorksHero - Header with overview metrics
 * 2. HowItWorksTimeline - 5-stage interactive release breakdown
 * 3. HowItWorksChecklist - Interactive pre-release asset readiness checker
 * 4. HowItWorksFaq - Complete FAQ accordion
 * 5. CtaBanner - Call to action banner
 */

import { HowItWorksHero } from "./how-it-works-hero";
import { HowItWorksTimeline } from "./how-it-works-timeline";
import { HowItWorksChecklist } from "./how-it-works-checklist";
import { HowItWorksFaq } from "./how-it-works-faq";
import { CtaBanner } from "@/components/shared/cta-banner";

export function HowItWorksPageContent() {
  return (
    <>
      <HowItWorksHero />
      <HowItWorksTimeline />
      <HowItWorksChecklist />
      <HowItWorksFaq />
      <CtaBanner
        heading="Ready to start your release?"
        subtext="Upload your tracks today and deliver to Spotify, Apple Music, and 150+ stores in days."
        primaryCtaText="Get started now"
        primaryCtaHref="#"
      />
    </>
  );
}
