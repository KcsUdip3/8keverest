/**
 * services/index.tsx
 *
 * Component-based architecture for the /services route:
 * 1. ServicesHero - Hero banner introducing 360° artist solutions
 * 2. ServicesGrid - Bento grid of 6 core service suites
 * 3. ServicesLabelSpotlight - Dedicated dark section for high-touch Label Services
 * 4. ServicesComparison - Side-by-side plan comparison table
 * 5. CtaBanner - Call to action banner
 */

import { ServicesHero } from "./services-hero";
import { ServicesGrid } from "./services-grid";
import { ServicesLabelSpotlight } from "./services-label-spotlight";
import { ServicesComparison } from "./services-comparison";
import { CtaBanner } from "@/components/shared/cta-banner";

export function ServicesPageContent() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <ServicesLabelSpotlight />
      <ServicesComparison />
      <CtaBanner
        heading="Elevate your music career with 8K Everest"
        subtext="From digital distribution to full-service label representation, we power the next generation of musical talent."
        primaryCtaText="Get in touch"
        primaryCtaHref="/artists"
      />
    </>
  );
}
