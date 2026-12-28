/**
 * shared/page-hero.tsx
 *
 * Full-viewport Hero section shared across all sub-pages (/distribution, /how-it-works, /services, /platforms, /artists).
 * Matches the Homepage Hero aesthetic 1:1:
 * - 100% full viewport height (min-h-screen)
 * - Pure black canvas with luminous bioluminescent video backdrop (opacity-80)
 * - Precision architectural grid lines (h-px & w-px white/10)
 * - Exact typography scale, font-display, and whitespace balancing
 * - Rounded-full CTA buttons with warm accent (#DD9B3F) hover transitions
 * - Bottom border-t border-white/10 telemetry stats row
 */

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface HeroCta {
  label: string;
  href: string;
  primary?: boolean;
}

export interface HeroStat {
  value: string;
  label: string;
}

interface PageHeroProps {
  eyebrow: string;
  titleLines: string[];
  description: string;
  ctas?: HeroCta[];
  stats?: HeroStat[];
  videoSrc?: string;
  dark?: boolean;
}

export function PageHero({
  eyebrow,
  titleLines,
  description,
  ctas = [],
  stats = [],
  videoSrc = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg-hero-0BnFGdr81Ifnj3WbBZoNt1KE4D5DMT.mp4",
}: PageHeroProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-start overflow-hidden bg-black text-white">
      {/* Background video — high fidelity 80% opacity matching homepage */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-80"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
        {/* Gradients ensuring flawless left-column text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" />
      </div>

      {/* Subtle architectural grid lines matching homepage hero */}
      <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none opacity-20">
        {[...Array(8)].map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute h-px bg-white/10"
            style={{
              top: `${12.5 * (i + 1)}%`,
              left: 0,
              right: 0,
            }}
          />
        ))}
        {[...Array(12)].map((_, i) => (
          <div
            key={`v-${i}`}
            className="absolute w-px bg-white/10"
            style={{
              left: `${8.33 * (i + 1)}%`,
              top: 0,
              bottom: 0,
            }}
          />
        ))}
      </div>

      {/* Hero content container */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 pt-36 pb-20 lg:pt-40 lg:pb-24">
        <div className="lg:max-w-[58%]">
          {/* Eyebrow */}
          <div
            className={`mb-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-white/60">
              <span className="w-8 h-px bg-white/30" />
              {eyebrow}
            </span>
          </div>

          {/* Main headline */}
          <div className="mb-6">
            <h1
              className={`text-left text-[clamp(2.5rem,5.5vw,5.5rem)] font-display leading-[0.94] tracking-tight text-white transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {titleLines.map((line, idx) => (
                <span key={idx} className="block whitespace-normal md:whitespace-nowrap">
                  {line}
                </span>
              ))}
            </h1>
          </div>

          {/* Description text */}
          <p
            className={`text-base md:text-lg text-white/70 max-w-xl leading-relaxed mb-10 transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {description}
          </p>

          {/* CTA buttons */}
          {ctas.length > 0 && (
            <div
              className={`flex flex-wrap items-center gap-4 mb-14 transition-all duration-1000 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              {ctas.map((cta) =>
                cta.primary ? (
                  <Link
                    key={cta.label}
                    href={cta.href}
                    className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#DD9B3F] hover:bg-white text-black text-sm font-medium transition-all duration-300 shadow-lg"
                  >
                    {cta.label}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <Link
                    key={cta.label}
                    href={cta.href}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 text-white hover:bg-white/10 transition-all duration-300 text-sm font-medium"
                  >
                    {cta.label}
                  </Link>
                )
              )}
            </div>
          )}

          {/* Stats Bar */}
          {stats.length > 0 && (
            <div
              className={`pt-8 border-t border-white/10 w-full transition-all duration-1000 delay-500 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="flex flex-wrap items-start gap-8 lg:gap-14">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1">
                    <span className="text-2xl lg:text-3xl font-display font-medium text-white">
                      {stat.value}
                    </span>
                    <span className="text-xs text-white/50 leading-tight">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
