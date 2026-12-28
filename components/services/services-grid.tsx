/**
 * services/services-grid.tsx
 *
 * Comprehensive bento grid of all 8K Everest services:
 * - Label Services
 * - Music Publishing Administration
 * - Sync Licensing & Brand Partnerships
 * - Marketing & DSP Playlist Pitching
 * - YouTube MCN & Content ID Protection
 * - Physical & Vinyl Distribution
 */

import { Music, Radio, Film, TrendingUp, ShieldCheck, Disc } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";

const services = [
  {
    icon: Music,
    title: "Full-Suite Label Services",
    badge: "Premier",
    description:
      "A customized partnership for high-impact releases. Gain dedicated A&R consulting, global PR strategies, DSP editorial positioning, and custom marketing budgets without giving up your catalog ownership.",
    features: [
      "Dedicated A&R & Release Manager",
      "Direct DSP Editorial Pitching",
      "Budget advances & tailored marketing funding",
    ],
  },
  {
    icon: Radio,
    title: "Global Digital Distribution",
    badge: "Core",
    description:
      "Deliver your music to 150+ digital stores and streaming platforms worldwide. Automatic ISRC assignment, lossless audio delivery, and 100% royalty retention with monthly accounting.",
    features: [
      "Spotify, Apple Music, TikTok, Amazon Music",
      "Fast 24-48h quality review turnaround",
      "Real-time stream and listener telemetry",
    ],
  },
  {
    icon: Film,
    title: "Sync Licensing & Placements",
    badge: "Growth",
    description:
      "Connect your master recordings with music supervisors across films, Netflix/Amazon series, television shows, video games, and international commercial advertising campaigns.",
    features: [
      "Direct pitching to global music supervisors",
      "One-stop master & publishing pre-cleared pitching",
      "Upfront sync fee + backend performance royalties",
    ],
  },
  {
    icon: TrendingUp,
    title: "Marketing & Playlist Strategy",
    badge: "Visibility",
    description:
      "Data-driven marketing and influencer campaigns designed to trigger streaming algorithm pick-ups (Discover Weekly, Release Radar) and high-engagement social trends.",
    features: [
      "Algorithmic trigger campaigns & TikTok seeding",
      "Official playlist editorial pitching",
      "Custom pre-save landing pages with retargeting pixels",
    ],
  },
  {
    icon: ShieldCheck,
    title: "YouTube MCN & Content ID",
    badge: "Protection",
    description:
      "Monetize user-generated videos using your music across YouTube, Facebook, and Instagram. Prevent unauthorized re-uploads and claim missed ad revenue automatically.",
    features: [
      "Official Artist Channel (OAC) verification & merge",
      "Automated acoustic fingerprinting across YouTube",
      "AdSense & micro-sync revenue collection",
    ],
  },
  {
    icon: Disc,
    title: "Physical & Merchandise",
    badge: "D2C",
    description:
      "Short-run vinyl pressing, custom CD manufacturing, and direct-to-fan global e-commerce fulfillment to maximize collector revenue.",
    features: [
      "Eco-vinyl pressing & bespoke packaging design",
      "Global warehousing and direct-to-fan fulfillment",
      "Bandcamp and Shopify automated integration",
    ],
  },
];

export function ServicesGrid() {
  return (
    <section id="services-grid" className="py-24 px-6 lg:px-8 bg-background">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel text="What We Provide" />

        <div className="mt-8 mb-16 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight mb-4">
            Everything an artist or label needs to scale globally.
          </h2>
          <p className="text-muted-foreground text-lg">
            Choose standalone distribution or tap into our full suite of boutique label and publisher services.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="group relative p-8 rounded-3xl bg-muted/20 hover:bg-muted/40 border border-border/80 hover:border-foreground/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-foreground text-background flex items-center justify-center shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-full bg-foreground/10 text-foreground">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-medium text-foreground mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-border/60 space-y-2.5">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-foreground/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-foreground/60" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
