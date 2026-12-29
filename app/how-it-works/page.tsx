import type { Metadata } from "next";
import { HowItWorksPageContent } from "@/components/how-it-works";
import { SiteShell } from "@/components/shared/site-shell";

export const metadata: Metadata = {
  title: "How It Works - 5-Step Digital Music Release Guide",
  description:
    "Learn how 8K Everest distributes your tracks in 5 simple steps. Free ISRC/UPC barcodes, quality control review, direct DDEX ingestion, and monthly payouts.",
  alternates: {
    canonical: "https://www.8keverest.com/how-it-works",
  },
  openGraph: {
    type: "website",
    siteName: "8K Everest",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "8K Everest, music distribution and artist services" }],
    title: "How It Works | 8K Everest",
    description: "From studio master to worldwide streaming platforms in 5 simple steps.",
    url: "https://www.8keverest.com/how-it-works",
  },
};

export default function HowItWorksPage() {
  return (
    <SiteShell>
      <HowItWorksPageContent />
    </SiteShell>
  );
}
