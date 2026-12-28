/**
 * artists/artists-spotlight.tsx
 *
 * Featured artist spotlight celebrating breakthrough successes and
 * chart-topping streaming milestones.
 */

import Image from "next/image";
import { Sparkles, Trophy, Play, Music } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function ArtistsSpotlight() {
  return (
    <section className="py-24 px-6 lg:px-8 bg-neutral-950 text-white relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <SectionLabel text="Artist Spotlight" dark />

        <div className="grid lg:grid-cols-12 gap-12 items-center mt-8">
          <div className="lg:col-span-6 relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl">
            <Image
              src="/artist/Brijesh-Shrestha-is-a-celebrated-Nepali-R-B-artist-known-for-his-soulful-voice-and-genre-blending-compositions-3-.jpg"
              alt="Brijesh Shrestha Spotlight"
              fill
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-mono mb-2 backdrop-blur-md">
                <Trophy className="w-3.5 h-3.5" />
                <span>Top Charting Artist</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-medium text-white">Brijesh Shrestha</h3>
              <p className="text-xs text-neutral-400 font-mono mt-1">Multi-Million Global Streams • Label Services Roster</p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium tracking-tight leading-tight">
              &ldquo;8K Everest gave us the global reach of a major while letting us stay 100% true to our sound.&rdquo;
            </h2>

            <p className="text-neutral-400 text-base md:text-lg leading-relaxed">
              Through strategic playlist pitching across Spotify & Apple Music, synchronized YouTube Content ID enforcement, and tailored marketing support, Brijesh Shrestha has grown from a breakout local sensation to a worldwide South Asian R&B icon.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-neutral-800">
              <div>
                <span className="text-2xl md:text-3xl font-display font-bold text-white block">850K+</span>
                <span className="text-xs text-neutral-400 font-mono">Monthly Listeners</span>
              </div>
              <div>
                <span className="text-2xl md:text-3xl font-display font-bold text-white block">150M+</span>
                <span className="text-xs text-neutral-400 font-mono">Cross-Platform Streams</span>
              </div>
              <div>
                <span className="text-2xl md:text-3xl font-display font-bold text-amber-400 block">100%</span>
                <span className="text-xs text-neutral-400 font-mono">Masters Retained</span>
              </div>
            </div>

            <div className="pt-4">
              <Button asChild className="rounded-full bg-white text-black hover:bg-white/90">
                <Link href="/services">Learn about Label Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
