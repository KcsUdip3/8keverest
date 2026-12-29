import { PageHero } from "@/components/shared/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import isolated from "@/public/images/isolated.jpeg";
import { DistFeatures } from "./dist-features";
import { DistProcess } from "./dist-process";
import { DistPlatforms } from "./dist-platforms";
import { DistRoyaltyBreakdown } from "./dist-royalty-breakdown";

export function DistributionPageContent() {
  return (
    <>
      <PageHero
        lines={["Your music,", "everywhere."]}
        description="Distribute your music to 150+ streaming platforms worldwide. Keep 100% of your royalties. Go live in 24–48 hours with zero technical headaches."
        image={isolated}
        primary={{ label: "Start distributing", href: "/signup" }}
        secondary={{ label: "How it works", href: "/how-it-works" }}
      />
      <DistFeatures />
      <DistProcess />
      <DistPlatforms />
      <DistRoyaltyBreakdown />
      <CtaBanner
        heading="Ready to release your music globally?"
        subtext="Join the independent artists and labels who trust 8K Everest for their music distribution."
        primaryCtaText="Start distributing today"
        primaryCtaHref="/signup"
      />
    </>
  );
}
