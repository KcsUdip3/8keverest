/**
 * platforms/platforms-directory.tsx
 *
 * Categorized interactive DSP directory allowing users to filter by:
 * - All
 * - Global Streaming
 * - Social & Short Form
 * - Regional Powerhouses
 * - Audiophile & Lossless
 */

"use client";

import { useState } from "react";
import { Globe, Music2, Share2, Radio, Headphones, Check } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";

const categories = [
  { id: "all", label: "All Platforms" },
  { id: "global", label: "Global Streaming" },
  { id: "social", label: "Social & Short Video" },
  { id: "regional", label: "Regional Leaders" },
  { id: "audiophile", label: "Hi-Res & Audiophile" },
];

const dspList = [
  { name: "Spotify", category: "global", region: "Global (180+ markets)", features: "Spotify for Artists, Canvas, Discovery Mode, Synced Lyrics", popularity: "Top Tier" },
  { name: "Apple Music", category: "global", region: "Global (167 markets)", features: "Apple Digital Masters, Spatial Audio (Dolby Atmos), Time-Synced Lyrics", popularity: "Top Tier" },
  { name: "YouTube Music & Content ID", category: "global", region: "Global (100+ markets)", features: "Official Artist Channels, Shorts integration, Content ID Fingerprinting", popularity: "Top Tier" },
  { name: "Amazon Music", category: "global", region: "Global (50+ markets)", features: "Amazon Music for Artists, HD / Ultra HD, Alexa Voice Integration", popularity: "Top Tier" },
  { name: "TikTok & ByteDance", category: "social", region: "Global", features: "TikTok Sound Library, CapCut Integration, Creator Licensing", popularity: "Viral" },
  { name: "Instagram & Facebook (Meta)", category: "social", region: "Global", features: "Instagram Reels, Stories, Facebook Video sound library", popularity: "Viral" },
  { name: "Snapchat", category: "social", region: "Global", features: "Snap Sounds, Lens audio integration", popularity: "Viral" },
  { name: "TIDAL", category: "audiophile", region: "Global (61 markets)", features: "HiRes FLAC, Dolby Atmos, Sony 360 Reality Audio", popularity: "Hi-Res" },
  { name: "Deezer", category: "global", region: "Global (180+ markets)", features: "Deezer Backstage, HiFi lossless audio, Flow algorithm", popularity: "Top Tier" },
  { name: "JioSaavn", category: "regional", region: "South Asia & Diaspora", features: "ArtistOne access, 16 Indian languages, Pro Audio", popularity: "Regional Leader" },
  { name: "Gaana", category: "regional", region: "India & South Asia", features: "Massive regional reach, HD streaming", popularity: "Regional Leader" },
  { name: "Wynk Music", category: "regional", region: "India", features: "Airtel network integration, Regional curated playlists", popularity: "Regional Leader" },
  { name: "Anghami", category: "regional", region: "Middle East & North Africa (MENA)", features: "Anghami for Creators, Arabic localization, Live Radio", popularity: "Regional Leader" },
  { name: "Boomplay", category: "regional", region: "Sub-Saharan Africa", features: "Top streaming service across Africa with 75M+ monthly users", popularity: "Regional Leader" },
  { name: "QQ Music / Tencent", category: "regional", region: "China", features: "Kugou, Kuwo, WeSing ecosystem reaching 600M+ listeners", popularity: "Massive Reach" },
  { name: "NetEase Cloud Music", category: "regional", region: "China", features: "Social music discovery & independent artist community in China", popularity: "Massive Reach" },
  { name: "Qobuz", category: "audiophile", region: "Europe, US, Japan", features: "24-bit 192kHz uncompressed studio quality streaming & purchase", popularity: "Hi-Res" },
  { name: "Pandora", category: "global", region: "United States", features: "Music Genome Project radio and on-demand streaming", popularity: "Radio" },
  { name: "SoundCloud", category: "global", region: "Global", features: "SoundCloud for Artists monetization, Next Pro integration", popularity: "Community" },
  { name: "iHeartRadio", category: "global", region: "North America, Australasia", features: "Digital radio broadcast syndication and podcasting", popularity: "Broadcast" },
];

export function PlatformsDirectory() {
  const [activeCat, setActiveCat] = useState("all");

  const filteredDSPs = activeCat === "all"
    ? dspList
    : dspList.filter((item) => item.category === activeCat);

  return (
    <section id="directory" className="py-24 px-6 lg:px-8 bg-background">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel text="Digital Store Directory" />

        <div className="mt-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight mb-4">
              Supported Streaming Platforms & Digital Outlets
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Filter by category to explore where your audio and video assets will be delivered.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCat(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  activeCat === cat.id
                    ? "bg-foreground text-background shadow-sm"
                    : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-border"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDSPs.map((dsp, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-muted/20 hover:bg-muted/40 border border-border/80 hover:border-foreground/20 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-medium text-lg text-foreground">
                    {dsp.name}
                  </h3>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-foreground/10 text-foreground">
                    {dsp.popularity}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                  <Globe className="w-3.5 h-3.5" />
                  <span>{dsp.region}</span>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {dsp.features}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-border/50 flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
                <Check className="w-3.5 h-3.5" />
                <span>Automatic DDEX Ingestion</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
