import type { Metadata } from "next";
import { ArtistsPageContent } from "@/components/artists";
import { SiteShell } from "@/components/shared/site-shell";

export const metadata: Metadata = {
  title: "Artists & Roster - Himalayan & Global Visionaries",
  description:
    "Meet the visionary roster of artists powered by 8K Everest, including Brijesh Shrestha, Achurjya Borpatra, Sushant Khatri, Anxmus, and Santosh Sunar.",
  alternates: {
    canonical: "https://www.8keverest.com/artists",
  },
  openGraph: {
    type: "website",
    siteName: "8K Everest",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "8K Everest, music distribution and artist services" }],
    title: "Official Artist Roster | 8K Everest",
    description: "The sound of the Himalayas and beyond — powering breakthrough independent artists.",
    url: "https://www.8keverest.com/artists",
  },
};

export default function ArtistsPage() {
  return (
    <SiteShell>
      <ArtistsPageContent />
    </SiteShell>
  );
}
