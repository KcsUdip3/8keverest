import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { ServicesPageContent } from "@/components/services";

export const metadata: Metadata = {
  title: "Services - Label Services, Sync Licensing & Playlist Pitching",
  description:
    "Explore 8K Everest 360° artist solutions: Boutique Label Services, A&R consultation, direct DSP playlist pitching, sync licensing, and rights management.",
  alternates: {
    canonical: "https://8keverest.com/services",
  },
  openGraph: {
    title: "Artist & Label Services | 8K Everest",
    description: "Full-suite label infrastructure and marketing solutions for breakthrough creators.",
    url: "https://8keverest.com/services",
  },
};

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navigation />
      <ServicesPageContent />
      <FooterSection />
    </main>
  );
}
