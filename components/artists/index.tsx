/**
 * artists/index.tsx
 *
 * Component-based architecture for the /artists route:
 * 1. ArtistsHero - Himalayan & global sound roster hero
 * 2. ArtistsRoster - Interactive artist cards with filter tags (Achurjya Borpatra, Anxmus, Brijesh Shrestha, Santosh Sunar, Sushant Khatri)
 * 3. ArtistsSpotlight - Highlighting chart success & milestone quotes
 * 4. ArtistsApplyForm - Onboarding and submission form for artists & labels
 * 5. CtaBanner - Call to action banner
 */

import { ArtistsHero } from "./artists-hero";
import { ArtistsRoster } from "./artists-roster";
import { ArtistsSpotlight } from "./artists-spotlight";
import { ArtistsApplyForm } from "./artists-apply-form";
import { CtaBanner } from "@/components/shared/cta-banner";

export function ArtistsPageContent() {
  return (
    <>
      <ArtistsHero />
      <ArtistsRoster />
      <ArtistsSpotlight />
      <ArtistsApplyForm />
      <CtaBanner
        heading="Ready to join the 8K Everest family?"
        subtext="Empowering artists with the tools, distribution, and label services needed to thrive worldwide."
        primaryCtaText="Get started"
        primaryCtaHref="#apply"
      />
    </>
  );
}
