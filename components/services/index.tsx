import { PageHero } from "@/components/shared/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import bridge from "@/public/images/bridge.jpeg";
import { ServicesGrid } from "./services-grid";
import { ServicesLabelSpotlight } from "./services-label-spotlight";
import { ServicesComparison } from "./services-comparison";

export function ServicesPageContent() {
  return (
    <>
      <PageHero
        lines={["Infrastructure for the", "modern music business."]}
        description="From global self-distribution to high-touch Label Services, sync licensing, and rights management — we provide the complete stack for visionary creators."
        image={bridge}
        primary={{ label: "Explore services", href: "#services-grid" }}
        secondary={{ label: "Compare service models", href: "#comparison" }}
      />
      <ServicesGrid />
      <ServicesLabelSpotlight />
      <ServicesComparison />
      <CtaBanner
        heading="Elevate your music career with 8K Everest"
        subtext="From digital distribution to full-service label representation, we power the next generation of musical talent."
        primaryCtaText="Get in touch"
        primaryCtaHref="/artists#apply"
      />
    </>
  );
}
