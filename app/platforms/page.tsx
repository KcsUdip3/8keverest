import type { Metadata } from "next";
import { PlatformsPageContent } from "@/components/platforms";
import { SiteShell } from "@/components/shared/site-shell";

export const metadata: Metadata = {
  title: "Platforms - 150+ Streaming Stores & Social Outlets Directory",
  description:
    "Deliver your music to Spotify, Apple Music, TikTok, YouTube Music, Amazon, JioSaavn, TIDAL, Deezer, and 150+ DSPs in 200+ countries with 8K Everest.",
  alternates: {
    canonical: "https://www.8keverest.com/platforms",
  },
  openGraph: {
    type: "website",
    siteName: "8K Everest",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "8K Everest, music distribution and artist services" }],
    title: "150+ Digital Store Partners | 8K Everest",
    description: "Direct DDEX audio feeds to every major streaming service and social sound library.",
    url: "https://www.8keverest.com/platforms",
  },
};

export default function PlatformsPage() {
  return (
    <SiteShell>
      <PlatformsPageContent />
    </SiteShell>
  );
}
