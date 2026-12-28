/**
 * services/services-comparison.tsx
 *
 * Tier comparison table between Self-Distributed and Label Services.
 */

import { Check, Minus } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const tiers = [
  {
    feature: "Distribution to 150+ DSPs",
    self: true,
    label: true,
  },
  {
    feature: "Keep 100% Master Ownership",
    self: true,
    label: true,
  },
  {
    feature: "Free ISRC & UPC Codes",
    self: true,
    label: true,
  },
  {
    feature: "YouTube Content ID & TikTok Monetization",
    self: true,
    label: true,
  },
  {
    feature: "Dedicated A&R / Product Manager",
    self: false,
    label: true,
  },
  {
    feature: "Direct DSP Playlist Editorial Pitching",
    self: false,
    label: true,
  },
  {
    feature: "Funded Marketing & Digital Ad Campaigns",
    self: false,
    label: true,
  },
  {
    feature: "Radio & PR Global Outreach",
    self: false,
    label: true,
  },
  {
    feature: "Sync & Brand Placement Representation",
    self: "Optional Add-on",
    label: "Included",
  },
];

export function ServicesComparison() {
  return (
    <section id="comparison" className="py-24 px-6 lg:px-8 bg-background border-t border-border">
      <div className="max-w-[1200px] mx-auto">
        <SectionLabel text="Service Tiers" />

        <div className="mt-8 mb-16 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight mb-4">
            Compare Our Service Models
          </h2>
          <p className="text-muted-foreground text-lg">
            Whether you want self-service tools or full-scale label muscle, we have a plan suited for your release.
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-card overflow-hidden shadow-sm">
          <div className="grid grid-cols-12 p-6 bg-muted/40 border-b border-border font-display font-medium text-sm md:text-base">
            <div className="col-span-6 md:col-span-6 text-foreground">Capability / Feature</div>
            <div className="col-span-3 md:col-span-3 text-center text-foreground">Self-Distributed</div>
            <div className="col-span-3 md:col-span-3 text-center text-foreground font-bold">Label Services</div>
          </div>

          <div className="divide-y divide-border/60">
            {tiers.map((row, i) => (
              <div key={i} className="grid grid-cols-12 p-5 items-center hover:bg-muted/20 transition-colors text-sm">
                <div className="col-span-6 md:col-span-6 text-foreground/90 font-medium">
                  {row.feature}
                </div>
                <div className="col-span-3 md:col-span-3 flex justify-center">
                  {typeof row.self === "boolean" ? (
                    row.self ? (
                      <Check className="w-5 h-5 text-emerald-500" />
                    ) : (
                      <Minus className="w-5 h-5 text-muted-foreground/40" />
                    )
                  ) : (
                    <span className="text-xs font-mono text-muted-foreground">{row.self}</span>
                  )}
                </div>
                <div className="col-span-3 md:col-span-3 flex justify-center">
                  {typeof row.label === "boolean" ? (
                    row.label ? (
                      <Check className="w-5 h-5 text-emerald-500 font-bold" />
                    ) : (
                      <Minus className="w-5 h-5 text-muted-foreground/40" />
                    )
                  ) : (
                    <span className="text-xs font-mono font-bold text-foreground">{row.label}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-12 p-6 bg-muted/30 border-t border-border gap-4">
            <div className="col-span-6 hidden md:block" />
            <div className="col-span-6 md:col-span-3 text-center">
              <Button asChild variant="outline" className="w-full rounded-full">
                <Link href="/distribution">Get Started</Link>
              </Button>
            </div>
            <div className="col-span-6 md:col-span-3 text-center">
              <Button asChild className="w-full rounded-full bg-foreground text-background hover:bg-foreground/90">
                <Link href="/artists">Apply Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
