import { PageHero } from "@/components/shared/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import support from "@/public/images/support.jpeg";
import { PlatformsDirectory } from "./platforms-directory";
import { PlatformsDeliveryMatrix } from "./platforms-delivery-matrix";
import { PlatformsTechFeatures } from "./platforms-tech-features";

export function PlatformsPageContent() {
  return (
    <>
      <PageHero
        lines={["Direct connections to", "150+ digital stores."]}
        description="Reach fans wherever they listen. We deliver direct DDEX XML audio feeds to Spotify, Apple Music, TikTok, Amazon, YouTube Music, and hundreds of regional platforms worldwide."
        image={support}
        primary={{ label: "Explore platform directory", href: "#directory" }}
        secondary={{ label: "Delivery times", href: "#delivery" }}
      />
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
