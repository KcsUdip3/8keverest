/**
 * artists/artists-hero.tsx
 *
 * Hero section for the Artists page.
 * Highlights the roster of visionary Himalayan and South Asian artists.
 */

import { PageHero } from "@/components/shared/page-hero";

export function ArtistsHero() {
  return (
    <PageHero
      dark
      videoSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg-hero-0BnFGdr81Ifnj3WbBZoNt1KE4D5DMT.mp4"
      eyebrow="Artist Roster & Community"
      titleLines={["The sound of the", "Himalayas & beyond."]}
      description="Home to trailblazing independent artists, chart-topping producers, and genre-defying visionaries taking Nepali and South Asian music to global audiences."
      ctas={[
        { label: "View artist roster", href: "#roster", primary: true },
        { label: "Join the roster", href: "#apply" },
      ]}
      stats={[
        { value: "500M+", label: "Total streams" },
        { value: "50K+", label: "Releases powered" },
        { value: "150+", label: "Countries reached" },
        { value: "#1", label: "Independent distributor" },
      ]}
    />
  );
}
