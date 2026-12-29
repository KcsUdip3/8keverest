import type { Metadata } from "next";
import { ServicesPageContent } from "@/components/services";
import { SiteShell } from "@/components/shared/site-shell";

export const metadata: Metadata = {
  title: "Services - Label Services, Sync Licensing & Playlist Pitching",
  description:
    "Explore 8K Everest 360° artist solutions: Boutique Label Services, A&R consultation, direct DSP playlist pitching, sync licensing, and rights management.",
  alternates: {
    canonical: "https://www.8keverest.com/services",
  },
  openGraph: {
    type: "website",
    siteName: "8K Everest",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "8K Everest, music distribution and artist services" }],
    title: "Artist & Label Services | 8K Everest",
    description: "Full-suite label infrastructure and marketing solutions for breakthrough creators.",
    url: "https://www.8keverest.com/services",
  },
};

export default function ServicesPage() {
  return (
    <SiteShell>
      <ServicesPageContent />
    </SiteShell>
  );
}
