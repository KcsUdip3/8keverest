/**
 * artists/artists-roster.tsx
 *
 * Interactive artist roster with filter tabs (All, Featured, Label Services, Self-Distributed).
 * Renders photos from /artist directory, bio details, genres, and tier badges.
 */

"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, Music, ExternalLink, Sparkles } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";

export interface Artist {
  name: string;
  image: string;
  label: "Label Services" | "Self-Distributed";
  featured?: boolean;
  genre: string;
  bio: string;
  monthlyListeners: string;
}

export const artistsData: Artist[] = [
  {
    name: "Brijesh Shrestha",
    image: "Brijesh-Shrestha-is-a-celebrated-Nepali-R-B-artist-known-for-his-soulful-voice-and-genre-blending-compositions-3-.jpg",
    label: "Label Services",
    featured: true,
    genre: "R&B / Soul / Pop",
    bio: "Celebrated Nepali R&B powerhouse known for soulful vocal delivery, chart-topping hits, and groundbreaking modern compositions.",
    monthlyListeners: "850K+",
  },
  {
    name: "Achurjya Borpatra",
    image: "achurjya_borpatra.jpg",
    label: "Self-Distributed",
    featured: true,
    genre: "Folk Fusion / Acoustic",
    bio: "Acclaimed singer-songwriter blending soulful Northeast Indian and Himalayan acoustic roots with contemporary storytelling.",
    monthlyListeners: "420K+",
  },
  {
    name: "Sushant Khatri",
    image: "sushantkhatri.jpg",
    label: "Self-Distributed",
    featured: true,
    genre: "Urban / Hip-Hop / Dance",
    bio: "Internationally renowned dancer, choreographer, and recording artist bringing electric rhythm and cinematic visuals to the global stage.",
    monthlyListeners: "610K+",
  },
  {
    name: "Anxmus",
    image: "anxmus.jpg",
    label: "Label Services",
    featured: false,
    genre: "Electronic / Trap / Bass",
    bio: "Prolific electronic producer crafting dark, atmospheric soundscapes and heavy-hitting festival beats across South Asia.",
    monthlyListeners: "230K+",
  },
  {
    name: "Santosh Sunar",
    image: "santosh sunar.jpeg",
    label: "Self-Distributed",
    featured: false,
    genre: "Contemporary Pop / Folk",
    bio: "Dynamic vocalist and lyricist bringing heart-stirring melodies and authentic Nepali folk-pop sensibilities to loyal listeners.",
    monthlyListeners: "190K+",
  },
];

export function ArtistsRoster() {
  const [filter, setFilter] = useState<"all" | "featured" | "Label Services" | "Self-Distributed">("all");

  const filtered = artistsData.filter((artist) => {
    if (filter === "all") return true;
    if (filter === "featured") return !!artist.featured;
    return artist.label === filter;
  });

  return (
    <section id="roster" className="py-24 px-6 lg:px-8 bg-background">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel text="Official Roster" />

        <div className="mt-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight mb-4">
              Featured Artists & Creators
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Meet the visionary artists distributing and growing their musical careers through the 8K Everest network.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Artists" },
              { id: "featured", label: "Featured" },
              { id: "Label Services", label: "Label Services" },
              { id: "Self-Distributed", label: "Self-Distributed" },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  filter === btn.id
                    ? "bg-foreground text-background shadow-sm"
                    : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-border"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Artists Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((artist, idx) => (
            <div
              key={idx}
              className="group rounded-3xl bg-muted/20 hover:bg-muted/40 border border-border/80 hover:border-foreground/20 overflow-hidden transition-all duration-300 flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900">
                <Image
                  src={`/artist/${artist.image}`}
                  alt={artist.name}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-mono font-medium backdrop-blur-md ${
                      artist.label === "Label Services"
                        ? "bg-amber-500/80 text-black border border-amber-300/40 font-semibold"
                        : "bg-black/60 text-white border border-white/20"
                    }`}
                  >
                    {artist.label}
                  </span>

                  {artist.featured && (
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-foreground/80 backdrop-blur-md text-background text-xs font-medium">
                      <Sparkles className="w-3 h-3 fill-current" />
                      Featured
                    </span>
                  )}
                </div>
              </div>

              {/* Artist Info */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-muted-foreground">{artist.genre}</span>
                    <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400">
                      {artist.monthlyListeners} streams
                    </span>
                  </div>

                  <h3 className="font-display font-medium text-2xl text-foreground mb-3 group-hover:text-foreground/80 transition-colors">
                    {artist.name}
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 mb-6">
                    {artist.bio}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground font-medium">
                  <span>Powered by 8K Everest</span>
                  <span className="group-hover:translate-x-1 transition-transform text-foreground flex items-center gap-1">
                    Listen <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
