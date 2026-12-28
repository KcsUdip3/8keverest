import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { DistributionPageContent } from "@/components/distribution";

export const metadata: Metadata = {
  title: "Distribution - Distribute Music to 150+ Stores Worldwide",
  description:
    "Distribute your music to Spotify, Apple Music, TikTok, Amazon Music, and 150+ digital streaming stores. Keep 100% of your royalties with zero hidden fees.",
  alternates: {
    canonical: "https://8keverest.com/distribution",
  },
  openGraph: {
    title: "Music Distribution | 8K Everest",
    description: "Distribute your music worldwide and keep 100% of your royalties. 24-48h turnaround.",
    url: "https://8keverest.com/distribution",
  },
};

export default function DistributionPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navigation />
      <DistributionPageContent />
      <FooterSection />
    </main>
  );
}
