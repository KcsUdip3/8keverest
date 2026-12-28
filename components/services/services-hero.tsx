/**
 * services/services-hero.tsx
 *
 * Hero section for the Services page.
 * Outlines 8K Everest's 360-degree music industry ecosystem.
 */

import { PageHero } from "@/components/shared/page-hero";

export function ServicesHero() {
  return (
    <PageHero
      dark
      videoSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg-hero-0BnFGdr81Ifnj3WbBZoNt1KE4D5DMT.mp4"
      eyebrow="360° Artist Solutions"
      titleLines={["Infrastructure for the", "modern music business."]}
      description="From global self-distribution to high-touch Label Services, sync licensing, and rights management — we provide the complete stack for visionary creators."
      ctas={[
        { label: "Explore services", href: "#services-grid", primary: true },
        { label: "Compare plans", href: "#comparison" },
      ]}
      stats={[
        { value: "6+", label: "Core service suites" },
        { value: "360°", label: "Artist management" },
        { value: "Global", label: "Sync & publishing" },
        { value: "Custom", label: "Label contracts" },
      ]}
    />
  );
}
