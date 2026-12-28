/**
 * platforms/platforms-delivery-matrix.tsx
 *
 * Live delivery matrix showcasing turnaround speeds across primary DSPs.
 */

import { Clock, Zap, ShieldCheck, RefreshCw } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";

const deliveryItems = [
  { name: "Spotify", time: "24 – 48 Hours", status: "Instant DDEX", note: "Spotify for Artists syncs instantly" },
  { name: "Apple Music & iTunes", time: "24 – 48 Hours", status: "Instant DDEX", note: "Lossless ALAC / Spatial Audio supported" },
  { name: "YouTube Music & Content ID", time: "12 – 24 Hours", status: "Fast Track", note: "Automated audio fingerprinting" },
  { name: "Amazon Music", time: "24 – 48 Hours", status: "Instant DDEX", note: "Ultra HD / 3D Audio supported" },
  { name: "TikTok & Instagram Reels", time: "24 Hours", status: "Fast Track", note: "Direct 60s sound clips & full audio" },
  { name: "TIDAL & Deezer", time: "24 – 72 Hours", status: "Standard", note: "Master quality FLAC audio" },
  { name: "JioSaavn & Gaana", time: "48 – 72 Hours", status: "Regional DDEX", note: "Full South Asian distribution" },
  { name: "Anghami & Boomplay", time: "48 – 72 Hours", status: "Regional DDEX", note: "Middle East & African territories" },
];

export function PlatformsDeliveryMatrix() {
  return (
    <section id="delivery" className="py-24 px-6 lg:px-8 bg-muted/20 border-t border-border">
      <div className="max-w-[1200px] mx-auto">
        <SectionLabel text="Delivery Performance" />

        <div className="mt-8 mb-16 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight mb-4">
            Estimated Ingestion Turnaround
          </h2>
          <p className="text-muted-foreground text-lg">
            Our automated DDEX ingestion pipelines ensure industry-leading delivery speeds to all major DSPs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {deliveryItems.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-card border border-border/80 flex items-center justify-between"
            >
              <div>
                <h4 className="font-display font-medium text-foreground text-base mb-1">{item.name}</h4>
                <p className="text-xs text-muted-foreground">{item.note}</p>
              </div>

              <div className="text-right">
                <span className="text-sm font-mono font-bold text-foreground block">{item.time}</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
