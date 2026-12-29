import { PageHero } from "@/components/shared/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import { artists } from "@/lib/artists";
import { ArtistsRoster } from "./artists-roster";
import { ArtistsSpotlight } from "./artists-spotlight";
import { ArtistsApplyForm } from "./artists-apply-form";

const lead = artists.find((artist) => artist.name.startsWith("Sushant")) ?? artists[0];

export function ArtistsPageContent() {
  return (
    <>
      <PageHero
        lines={["The sound of the", "Himalayas & beyond."]}
        description="Home to trailblazing independent artists, chart-topping producers, and genre-defying visionaries taking Nepali and South Asian music to global audiences."
        treatment="photo"
        image={lead.image}
        imageAlt={`Portrait of ${lead.name}`}
        primary={{ label: "View artist roster", href: "#roster" }}
        secondary={{ label: "Join the roster", href: "#apply" }}
      />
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
