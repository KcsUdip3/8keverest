import type { Metadata } from "next";
import { DistributionPageContent } from "@/components/distribution";
import { SiteShell } from "@/components/shared/site-shell";

export const metadata: Metadata = {
  title: "Distribution - Distribute Music to 150+ Stores Worldwide",
  description:
    "Distribute your music to Spotify, Apple Music, TikTok, Amazon Music, and 150+ digital streaming stores. Keep 100% of your royalties with zero hidden fees.",
  alternates: {
    canonical: "https://www.8keverest.com/distribution",
  },
  openGraph: {
    type: "website",
    siteName: "8K Everest",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "8K Everest, music distribution and artist services" }],
    title: "Music Distribution | 8K Everest",
    description: "Distribute your music worldwide and keep 100% of your royalties. 24-48h turnaround.",
    url: "https://www.8keverest.com/distribution",
  },
};

export default function DistributionPage() {
  return (
    <SiteShell>
      <DistributionPageContent />
    </SiteShell>
  );
}
