/**
 * platforms/index.tsx
 *
 * Component-based architecture for the /platforms route:
 * 1. PlatformsHero - Worldwide DSP coverage hero
 * 2. PlatformsDirectory - Filterable directory of 20+ store partners
 * 3. PlatformsDeliveryMatrix - Real turnaround time SLA matrix
 * 4. PlatformsTechFeatures - Dolby Atmos, Spatial Audio, Lyrics & Canvas support
 * 5. CtaBanner - Call to action banner
 */

import { PlatformsHero } from "./platforms-hero";
import { PlatformsDirectory } from "./platforms-directory";
import { PlatformsDeliveryMatrix } from "./platforms-delivery-matrix";
import { PlatformsTechFeatures } from "./platforms-tech-features";
import { CtaBanner } from "@/components/shared/cta-banner";

export function PlatformsPageContent() {
  return (
    <>
      <PlatformsHero />
      <PlatformsDirectory />
      <PlatformsDeliveryMatrix />
      <PlatformsTechFeatures />
      <CtaBanner
        heading="Get your music into 150+ stores worldwide"
        subtext="Start releasing your tracks today and appear on Spotify, Apple Music, TikTok, and beyond."
        primaryCtaText="Distribute now"
        primaryCtaHref="/distribution"
      />
    </>
  );
}
