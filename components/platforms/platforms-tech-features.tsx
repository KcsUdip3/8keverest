/**
 * platforms/platforms-tech-features.tsx
 *
 * Technical DSP capabilities:
 * - Dolby Atmos / Spatial Audio
 * - Apple Digital Masters
 * - Musixmatch Synced Lyrics
 * - Spotify Canvas & Pre-Save
 */

import { Sparkles, Music, Mic2, Smartphone, Volume2 } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";

const techSpecs = [
  {
    icon: Volume2,
    title: "Dolby Atmos & Spatial Audio",
    desc: "Submit immersive multi-channel ADM BWF files for Apple Music, Amazon Music, and TIDAL spatial listening experiences.",
  },
  {
    icon: Music,
    title: "Apple Digital Masters (ADM)",
    desc: "Maintain highest audio fidelity with accredited Apple Digital Masters delivery standards.",
  },
  {
    icon: Mic2,
    title: "Synced Lyrics & Musixmatch",
    desc: "Synchronize word-by-word lyrics across Instagram Stories, Spotify, and Apple Music player interfaces.",
  },
  {
    icon: Smartphone,
    title: "Spotify Canvas & Short Videos",
    desc: "Deliver 9:16 looping vertical video visuals directly to your Spotify song player screens.",
  },
];

export function PlatformsTechFeatures() {
  return (
    <section className="py-24 px-6 lg:px-8 bg-background border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel text="Next-Gen Audio Formats" />

        <div className="mt-8 mb-16 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight mb-4">
            Built for modern listening formats & social features.
          </h2>
          <p className="text-muted-foreground text-lg">
            We support all advanced audio technologies and interactive visual enhancements required by leading DSPs today.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techSpecs.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-muted/20 hover:bg-muted/40 border border-border/80 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-foreground text-background flex items-center justify-center mb-6 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-display font-medium text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
