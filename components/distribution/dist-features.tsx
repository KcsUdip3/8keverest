/**
 * distribution/dist-features.tsx
 *
 * 6-feature bento grid for the Distribution page.
 * Each card has an icon, title, and description.
 * Cards sit in a borderless pixel-grid layout (gap-px on a muted bg).
 * Hover shows a subtle background shift.
 */

"use client";

import { Globe, Clock, BarChart3, ShieldCheck, Music2, Zap } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";

const features = [
  {
    icon: Globe,
    title: "150+ Platforms",
    description:
      "Reach every corner of the world — Spotify, Apple Music, YouTube Music, TikTok, Deezer, Tidal, Amazon Music, regional powerhouses, and 130+ more.",
  },
  {
    icon: Clock,
    title: "24–48 Hour Delivery",
    description:
      "From upload to live faster than anywhere else. We handle all platform encoding, metadata validation, and delivery automatically.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description:
      "Monitor streams, saves, downloads, and royalties across every platform in a single transparent dashboard updated daily.",
  },
  {
    icon: ShieldCheck,
    title: "Content ID Protection",
    description:
      "Advanced YouTube Content ID and multi-platform content protection ensures your music earns from every use, everywhere, always.",
  },
  {
    icon: Music2,
    title: "100% Royalty Retention",
    description:
      "Every cent you earn is yours. We never take a cut of your streaming revenue. Unlimited releases, unlimited earnings.",
  },
  {
    icon: Zap,
    title: "No Hidden Fees",
    description:
      "Simple, transparent pricing. One annual plan covers unlimited releases, unlimited artists, unlimited platforms — no surprises.",
  },
];

export function DistFeatures() {
  return (
    <section className="py-32 lg:py-40 max-w-[1400px] mx-auto px-6 lg:px-12">
      <div className="mb-20">
        <SectionLabel text="What's included" />
        <h2 className="text-6xl md:text-7xl lg:text-[100px] font-display tracking-tight leading-[0.9]">
          Everything you need
          <br />
          <span className="text-muted-foreground">to release.</span>
        </h2>
      </div>

      {/* Pixel-border bento grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/10">
        {features.map((f) => (
          <div
            key={f.title}
            className="group p-8 lg:p-10 bg-background hover:bg-foreground/[0.03] transition-colors duration-300"
          >
            <f.icon className="w-8 h-8 text-[#DD9B3F] mb-6 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-xl font-display mb-3">{f.title}</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
