import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { HowItWorksPageContent } from "@/components/how-it-works";

export const metadata: Metadata = {
  title: "How It Works - 5-Step Digital Music Release Guide",
  description:
    "Learn how 8K Everest distributes your tracks in 5 simple steps. Free ISRC/UPC barcodes, quality control review, direct DDEX ingestion, and monthly payouts.",
  alternates: {
    canonical: "https://8keverest.com/how-it-works",
  },
  openGraph: {
    title: "How It Works | 8K Everest",
    description: "From studio master to worldwide streaming platforms in 5 simple steps.",
    url: "https://8keverest.com/how-it-works",
  },
};

export default function HowItWorksPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navigation />
      <HowItWorksPageContent />
      <FooterSection />
    </main>
  );
}
