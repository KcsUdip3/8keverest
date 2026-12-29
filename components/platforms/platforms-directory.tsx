"use client";

import { useState } from "react";
import { FilterBar } from "@/components/shared/filter-bar";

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
  const [active, setActive] = useState("all");
  const visible = active === "all" ? dspList : dspList.filter((dsp) => dsp.category === active);

  return (
    <section id="directory" className="wrap section scroll-mt-20">
      <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
        <h2 className="font-display text-display-md lg:col-span-7">Supported Streaming Platforms &amp; Digital Outlets</h2>
        <p className="max-w-[30rem] text-lead text-bone-soft lg:col-span-4 lg:col-start-9">
          Filter by category to explore where your audio and video assets will be delivered.
        </p>
      </div>
      <FilterBar
        label="Platform category"
        options={categories}
        value={active}
        onChange={setActive}
        status={`${visible.length} ${visible.length === 1 ? "platform" : "platforms"} shown`}
      />
      <ul className="mt-4">
        {visible.map((dsp) => (
          <li key={dsp.name} className="grid gap-x-10 gap-y-1 border-t border-line py-5 md:grid-cols-12 md:items-baseline">
            <h3 className="font-display text-display-sm md:col-span-5">{dsp.name}</h3>
            <p className="text-bone md:col-span-3">{dsp.region}</p>
            <p className="text-bone-soft md:col-span-4">{dsp.features}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
