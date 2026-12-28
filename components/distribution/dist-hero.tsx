/**
 * distribution/dist-hero.tsx
 *
 * Hero section for the Distribution page.
 * Uses the global PageHero with page-specific props:
 * - Dark background with background video
 * - Two CTA buttons (primary + secondary)
 * - 4 key stats
 */

import { PageHero } from "@/components/shared/page-hero";

export function DistHero() {
  return (
    <PageHero
      dark
      videoSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg-hero-0BnFGdr81Ifnj3WbBZoNt1KE4D5DMT.mp4"
      eyebrow="Global Music Distribution"
      titleLines={["Your music,", "everywhere."]}
      description="Distribute your music to 150+ streaming platforms worldwide. Keep 100% of your royalties. Go live in 24–48 hours with zero technical headaches."
      ctas={[
        { label: "Start distributing", href: "#", primary: true },
        { label: "How it works", href: "/how-it-works" },
      ]}
      stats={[
        { value: "150+", label: "Streaming platforms" },
        { value: "50K+", label: "Songs distributed" },
        { value: "100%", label: "Royalty retention" },
        { value: "24H", label: "Avg. delivery time" },
      ]}
    />
  );
}
