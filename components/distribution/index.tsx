/**
 * distribution/index.tsx
 *
 * Assembles the modular component architecture for the /distribution route:
 * 1. DistHero - Full viewport hero with video bg, stats, and primary actions
 * 2. DistFeatures - 6-item bento grid highlighting core capabilities
 * 3. DistProcess - 4-step interactive release pipeline
 * 4. DistPlatformsMarquee - Infinite moving badges of global store partners
 * 5. DistRoyaltyBreakdown - Interactive royalty simulator & financial transparency
 * 6. CtaBanner - Bottom conversion banner
 */

import { DistHero } from "./dist-hero";
import { DistFeatures } from "./dist-features";
import { DistProcess } from "./dist-process";
import { DistPlatformsMarquee } from "./dist-platforms-marquee";
import { DistRoyaltyBreakdown } from "./dist-royalty-breakdown";
import { CtaBanner } from "@/components/shared/cta-banner";

export function DistributionPageContent() {
  return (
    <>
      <DistHero />
      <DistFeatures />
      <DistProcess />
      <DistPlatformsMarquee />
      <DistRoyaltyBreakdown />
      <CtaBanner
        heading="Ready to release your music globally?"
        subtext="Join thousands of independent artists and labels who trust 8K Everest for their music distribution."
        primaryCtaText="Start distributing today"
        primaryCtaHref="#"
      />
    </>
  );
}
