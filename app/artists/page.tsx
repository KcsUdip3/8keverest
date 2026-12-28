import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { ArtistsPageContent } from "@/components/artists";

export const metadata: Metadata = {
  title: "Artists & Roster - Himalayan & Global Visionaries",
  description:
    "Meet the visionary roster of artists powered by 8K Everest, including Brijesh Shrestha, Achurjya Borpatra, Sushant Khatri, Anxmus, and Santosh Sunar.",
  alternates: {
    canonical: "https://8keverest.com/artists",
  },
  openGraph: {
    title: "Official Artist Roster | 8K Everest",
    description: "The sound of the Himalayas and beyond — powering breakthrough independent artists.",
    url: "https://8keverest.com/artists",
  },
};

export default function ArtistsPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navigation />
      <ArtistsPageContent />
      <FooterSection />
    </main>
  );
}
