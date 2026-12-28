import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { PlatformsPageContent } from "@/components/platforms";

export const metadata: Metadata = {
  title: "Platforms - 150+ Streaming Stores & Social Outlets Directory",
  description:
    "Deliver your music to Spotify, Apple Music, TikTok, YouTube Music, Amazon, JioSaavn, TIDAL, Deezer, and 150+ DSPs in 200+ countries with 8K Everest.",
  alternates: {
    canonical: "https://8keverest.com/platforms",
  },
  openGraph: {
    title: "150+ Digital Store Partners | 8K Everest",
    description: "Direct DDEX audio feeds to every major streaming service and social sound library.",
    url: "https://8keverest.com/platforms",
  },
};

export default function PlatformsPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navigation />
      <PlatformsPageContent />
      <FooterSection />
    </main>
  );
}
