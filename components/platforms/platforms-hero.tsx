/**
 * platforms/platforms-hero.tsx
 *
 * Hero section for the Platforms page.
 * Highlights worldwide reach across 150+ DSPs in 200+ countries.
 */

import { PageHero } from "@/components/shared/page-hero";

export function PlatformsHero() {
  return (
    <PageHero
      dark
      videoSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg-hero-0BnFGdr81Ifnj3WbBZoNt1KE4D5DMT.mp4"
      eyebrow="Global DSP Network"
      titleLines={["Direct connections to", "150+ digital stores."]}
      description="Reach fans wherever they listen. We deliver direct DDEX XML audio feeds to Spotify, Apple Music, TikTok, Amazon, YouTube Music, and hundreds of regional platforms worldwide."
      ctas={[
        { label: "Explore platform directory", href: "#directory", primary: true },
        { label: "Delivery times", href: "#delivery" },
      ]}
      stats={[
        { value: "150+", label: "Store partners" },
        { value: "200+", label: "Countries & territories" },
        { value: "DDEX", label: "Direct XML ingestion" },
        { value: "Lossless", label: "Audio preservation" },
      ]}
    />
  );
}
