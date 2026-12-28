/**
 * how-it-works/how-it-works-hero.tsx
 *
 * Hero section for the How It Works page.
 * Uses PageHero with dark styling, clear milestone indicators and CTAs.
 */

import { PageHero } from "@/components/shared/page-hero";

export function HowItWorksHero() {
  return (
    <PageHero
      dark
      videoSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg-hero-0BnFGdr81Ifnj3WbBZoNt1KE4D5DMT.mp4"
      eyebrow="Step-by-step Guide"
      titleLines={["From studio recording", "to global listeners."]}
      description="Learn how 8K Everest processes, quality-checks, and distributes your master audio files to 150+ digital streaming platforms in 5 simple steps."
      ctas={[
        { label: "Create free account", href: "#", primary: true },
        { label: "View FAQ", href: "#faq" },
      ]}
      stats={[
        { value: "5 Steps", label: "To complete release" },
        { value: "24–48h", label: "Review & ingestion" },
        { value: "0%", label: "Royalty deduction" },
        { value: "100%", label: "Master ownership" },
      ]}
    />
  );
}
