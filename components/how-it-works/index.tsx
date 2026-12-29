import { PageHero } from "@/components/shared/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import process from "@/public/images/how-it-works.jpeg";
import { HowItWorksTimeline } from "./how-it-works-timeline";
import { HowItWorksChecklist } from "./how-it-works-checklist";
import { HowItWorksFaq } from "./how-it-works-faq";

export function HowItWorksPageContent() {
  return (
    <>
      <PageHero
        lines={["From studio recording", "to global listeners."]}
        description="Learn how 8K Everest processes, quality-checks, and distributes your master audio files to 150+ digital streaming platforms in 5 simple steps."
        image={process}
        primary={{ label: "Create free account", href: "/signup" }}
        secondary={{ label: "View FAQ", href: "#faq" }}
      />
      <HowItWorksTimeline />
      <HowItWorksChecklist />
      <HowItWorksFaq />
      <CtaBanner
        heading="Ready to start your release?"
        subtext="Upload your tracks today and deliver to Spotify, Apple Music, and 150+ stores in days."
        primaryCtaText="Get started now"
        primaryCtaHref="/signup"
      />
    </>
  );
}
