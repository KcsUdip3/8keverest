/**
 * shared/cta-banner.tsx
 *
 * Full-width CTA banner used at the bottom of every page.
 * Accepts a heading, sub-text, and primary CTA button.
 */

import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBannerProps {
  heading: string;
  subtext: string;
  ctaLabel?: string;
  primaryCtaText?: string;
  ctaHref?: string;
  primaryCtaHref?: string;
  dark?: boolean;
}

export function CtaBanner({
  heading,
  subtext,
  ctaLabel,
  primaryCtaText,
  ctaHref = "#",
  primaryCtaHref,
  dark = false,
}: CtaBannerProps) {
  const label = primaryCtaText || ctaLabel || "Get Started";
  const href = primaryCtaHref || ctaHref || "#";
  return (
    <section
      className={`py-32 lg:py-40 ${
        dark ? "bg-[oklch(0.09_0.01_260)] text-white" : ""
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div
          className={`border p-12 lg:p-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 ${
            dark ? "border-white/10" : "border-foreground"
          }`}
        >
          <div>
            <h2 className="text-5xl lg:text-7xl font-display leading-tight mb-4">
              {heading}
            </h2>
            <p className={`text-lg max-w-lg ${dark ? "text-white/50" : "text-muted-foreground"}`}>
              {subtext}
            </p>
          </div>
          <Link
            href={href}
            className="group shrink-0 inline-flex items-center gap-3 px-10 py-5 bg-[#DD9B3F] text-black font-medium hover:bg-white transition-colors duration-300 rounded-full"
          >
            {label}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
