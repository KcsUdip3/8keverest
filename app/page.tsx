import { Artists } from "@/components/home/artists";
import { Hero } from "@/components/home/hero";
import { Offer } from "@/components/home/offer";
import { Pricing } from "@/components/home/pricing";
import { Quotes } from "@/components/home/quotes";
import { Steps } from "@/components/home/steps";
import { Stores } from "@/components/home/stores";
import { Support } from "@/components/home/support";
import { CtaBanner } from "@/components/shared/cta-banner";
import { SiteShell } from "@/components/shared/site-shell";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <Artists />
      <Offer />
      <Steps />
      <Support />
      <Stores />
      <Quotes />
      <Pricing />
      <CtaBanner
        heading="Let’s make music work."
        subtext="Open an account and upload your first release, or write to us and tell us what you are working on."
        primaryCtaText="Create an account"
        primaryCtaHref="/signup"
        secondaryCtaText="Email the team"
        secondaryCtaHref={`mailto:${site.email}`}
      />
    </SiteShell>
  );
}
