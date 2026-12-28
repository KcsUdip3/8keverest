/**
 * distribution/dist-process.tsx
 *
 * 4-step release process displayed as a dark horizontal card row.
 * Each card shows a step number, title, and description.
 * Hover highlights an individual card with a border lift.
 */

"use client";

import { useState } from "react";
import { SectionLabel } from "@/components/shared/section-label";

const steps = [
  {
    number: "01",
    title: "Upload your track",
    desc: "Drag and drop your audio file (WAV, FLAC, MP3) along with 3000×3000px cover art and full metadata.",
  },
  {
    number: "02",
    title: "Choose platforms",
    desc: "Select from 150+ streaming and download platforms worldwide, or target specific regions.",
  },
  {
    number: "03",
    title: "Set release date",
    desc: "Schedule your drop for the exact date and time. Pre-save campaign links are generated automatically.",
  },
  {
    number: "04",
    title: "Go live worldwide",
    desc: "Your music is delivered, processed, and live — ready to be heard by millions in 24–48 hours.",
  },
];

export function DistProcess() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="py-24 lg:py-32 bg-[oklch(0.09_0.01_260)] text-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="mb-20">
          <SectionLabel text="The process" dark />
          <h2 className="text-6xl md:text-7xl lg:text-[100px] font-display tracking-tight leading-[0.9]">
            Four steps.
            <br />
            <span className="text-white/30">One release.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, i) => (
            <div
              key={step.number}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`border p-8 transition-all duration-400 ${
                hovered === i
                  ? "border-[#DD9B3F]/60 bg-white/[0.04] -translate-y-1"
                  : "border-white/10"
              }`}
            >
              <span
                className={`text-5xl font-display mb-8 block transition-colors duration-300 ${
                  hovered === i ? "text-[#DD9B3F]" : "text-white/20"
                }`}
              >
                {step.number}
              </span>
              <h3 className="text-2xl font-display mb-4">{step.title}</h3>
              <p className="text-white/50 leading-relaxed text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
