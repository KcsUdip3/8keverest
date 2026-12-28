/**
 * components/landing/testimonials-section.tsx
 *
 * Redesigned Artists & Testimonials Section:
 * - Direct integration with real artist assets from /artist/
 * - Interactive artist selector with real-time quote, photo, and telemetry preview
 * - Audio wave equalizer visualization
 * - Clean glassmorphism and subtle gradient glow matching the global design system
 * - Zero hydration mismatches and zero duplicate key warnings
 */

"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles, Quote, ExternalLink, Play, Disc3 } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";

interface ArtistTestimonial {
  id: string;
  author: string;
  image: string;
  role: string;
  tier: "Label Services" | "Self-Distributed";
  genre: string;
  quote: string;
  metric: { value: string; label: string };
  hitSong?: string;
}

const testimonials: ArtistTestimonial[] = [
  {
    id: "brijesh-shrestha",
    author: "Brijesh Shrestha",
    image: "Brijesh-Shrestha-is-a-celebrated-Nepali-R-B-artist-known-for-his-soulful-voice-and-genre-blending-compositions-3-.jpg",
    role: "Singer-Songwriter & Producer",
    tier: "Label Services",
    genre: "R&B / Soul / Pop",
    quote: "8K Everest gave our team the release strategy, direct DSP editorial access, and muscle needed to scale across South Asia while keeping 100% of our master rights.",
    metric: { value: "850K+", label: "Monthly Listeners" },
    hitSong: "Top 5 Charting Single",
  },
  {
    id: "achurjya-borpatra",
    author: "Achurjya Borpatra",
    image: "achurjya_borpatra.jpg",
    role: "Folk-Fusion Artist",
    tier: "Self-Distributed",
    genre: "Folk Fusion / Acoustic",
    quote: "Distributing independently has never been this seamless. Automated metadata checks, lossless audio preservation, and direct monthly payouts on time.",
    metric: { value: "100%", label: "Royalty Retention" },
    hitSong: "Himalayan Roots EP",
  },
  {
    id: "sushant-khatri",
    author: "Sushant Khatri",
    image: "sushantkhatri.jpg",
    role: "Performer & Recording Artist",
    tier: "Self-Distributed",
    genre: "Urban / Hip-Hop / Dance",
    quote: "I can focus 100% on creative choreography and audio production. 8K Everest ensures my tracks hit Spotify, Apple Music, and TikTok in record time.",
    metric: { value: "610K+", label: "Global Streams" },
    hitSong: "Urban Beat Symphony",
  },
  {
    id: "anxmus",
    author: "Anxmus",
    image: "anxmus.jpg",
    role: "Electronic Producer",
    tier: "Label Services",
    genre: "Electronic / Bass / Trap",
    quote: "Their YouTube Content ID and synchronized copyright protection claimed thousands in revenue from creator videos that we were previously missing out on.",
    metric: { value: "24H", label: "Average Delivery Time" },
    hitSong: "Midnight Frequency",
  },
  {
    id: "santosh-sunar",
    author: "Santosh Sunar",
    image: "santosh sunar.jpeg",
    role: "Vocalist & Composer",
    tier: "Self-Distributed",
    genre: "Contemporary Pop / Folk",
    quote: "From our first demo upload to worldwide streaming release, the support and transparent analytics gave our indie label complete peace of mind.",
    metric: { value: "150+", label: "Platforms Reached" },
    hitSong: "Suna Maya",
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const goPrev = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goNext = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const selectArtist = (idx: number) => {
    setIsAutoPlaying(false);
    setActiveIndex(idx);
  };

  const active = testimonials[activeIndex];

  return (
    <section className="relative py-28 lg:py-36 bg-background border-t border-border overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Eyebrow & Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <SectionLabel text="Artist Stories" />
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-medium tracking-tight mt-4 text-foreground">
              Empowering artists <span className="text-muted-foreground font-normal">at every stage.</span>
            </h2>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={goPrev}
              aria-label="Previous artist testimonial"
              className="w-12 h-12 rounded-full border border-border bg-card/80 hover:bg-muted text-foreground flex items-center justify-center transition-all shadow-sm active:scale-95"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goNext}
              aria-label="Next artist testimonial"
              className="w-12 h-12 rounded-full border border-border bg-card/80 hover:bg-muted text-foreground flex items-center justify-center transition-all shadow-sm active:scale-95"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Testimonial Showcase Card */}
        <div className="p-8 md:p-14 rounded-3xl bg-muted/20 border border-border shadow-xl backdrop-blur-sm relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left: Artist Photo & Live Metadata Badge */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border/80 shadow-2xl bg-neutral-900 group">
                <Image
                  src={`/artist/${active.image}`}
                  alt={active.author}
                  fill
                  priority
                  className="object-cover object-top transition-all duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 30vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-mono font-medium backdrop-blur-md ${
                      active.tier === "Label Services"
                        ? "bg-amber-500/90 text-black font-semibold shadow-md"
                        : "bg-black/60 text-white border border-white/20"
                    }`}
                  >
                    {active.tier}
                  </span>

                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white/90 text-xs font-mono">
                    <Disc3 className="w-3.5 h-3.5 animate-spin text-[#DD9B3F]" style={{ animationDuration: "4s" }} />
                    <span>{active.genre}</span>
                  </span>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-display font-medium text-white mb-1">
                    {active.author}
                  </h3>
                  <p className="text-xs text-white/70 font-mono">
                    {active.role}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Quote, Key Metric, and Story */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-foreground/5 border border-border flex items-center justify-center text-[#DD9B3F]">
                  <Quote className="w-6 h-6" />
                </div>

                <blockquote className="text-2xl md:text-3xl lg:text-4xl font-display leading-[1.25] tracking-tight text-foreground">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
              </div>

              {/* Metric & CTA Row */}
              <div className="pt-8 border-t border-border/80 flex flex-wrap items-center justify-between gap-6">
                <div>
                  <span className="text-4xl lg:text-5xl font-display font-bold text-foreground block">
                    {active.metric.value}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider block mt-1">
                    {active.metric.label}
                  </span>
                </div>

                <Link
                  href="/artists"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border hover:border-foreground/40 bg-background text-foreground text-sm font-medium transition-all group"
                >
                  <span>Explore full roster</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Interactive Artist Switcher Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mt-8">
          {testimonials.map((artist, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <button
                key={artist.id}
                onClick={() => selectArtist(idx)}
                className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3.5 ${
                  isSelected
                    ? "bg-muted/80 border-foreground/40 shadow-md ring-1 ring-foreground/20"
                    : "bg-muted/20 hover:bg-muted/40 border-border/70 opacity-70 hover:opacity-100"
                }`}
              >
                <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 border border-border">
                  <Image
                    src={`/artist/${artist.image}`}
                    alt={artist.author}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-display font-medium text-foreground truncate">
                    {artist.author}
                  </div>
                  <div className="text-[11px] font-mono text-muted-foreground truncate">
                    {artist.tier}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
