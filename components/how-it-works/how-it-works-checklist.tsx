/**
 * how-it-works/how-it-works-checklist.tsx
 *
 * Interactive pre-release checklist for artists to ensure their master audio,
 * artwork, and metadata are 100% compliant before submission.
 */

"use client";

import { useState } from "react";
import { CheckSquare, Square, FileAudio, Image as ImageIcon, Tag, Sparkles } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";

const checklistItems = [
  { id: "audio", icon: FileAudio, title: "Lossless Audio Master (WAV or FLAC)", desc: "16-bit or 24-bit, 44.1kHz sample rate or higher, non-clipped master file." },
  { id: "art", icon: ImageIcon, title: "Cover Artwork (3000 x 3000 px)", desc: "Square JPG/PNG without barcodes, social media handles, price tags, or blur." },
  { id: "meta", icon: Tag, title: "Clean Metadata & Contributor Credits", desc: "Correct spellings for featured artists, lyricists, composers, and explicit warning tags." },
  { id: "pitch", icon: Sparkles, title: "Pitch Notes & Marketing Plan", desc: "A brief synopsis of your track, genre mood tags, and promotional roadmap." },
];

export function HowItWorksChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    audio: true,
    art: true,
  });

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checked).filter(Boolean).length;

  return (
    <section className="py-20 px-6 lg:px-8 bg-background border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel text="Release Readiness" />

        <div className="grid lg:grid-cols-12 gap-12 items-center mt-8">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl md:text-4xl font-display font-medium tracking-tight">
              Pre-Release Launch Checklist
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              Verify that your assets meet worldwide DSP requirements. Submitting compliant assets ensures instant approval with zero delivery delays.
            </p>

            <div className="p-4 rounded-2xl bg-muted/40 border border-border flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-foreground block">Checklist Readiness</span>
                <span className="text-xs text-muted-foreground">{completedCount} of {checklistItems.length} items checked</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-mono font-bold text-foreground">
                  {Math.round((completedCount / checklistItems.length) * 100)}%
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            {checklistItems.map((item) => {
              const isDone = !!checked[item.id];
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  onClick={() => toggle(item.id)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-start gap-4 ${
                    isDone
                      ? "bg-muted/40 border-foreground/30 shadow-sm"
                      : "bg-card border-border hover:border-foreground/20 opacity-70"
                  }`}
                >
                  <button className="mt-1 text-foreground shrink-0">
                    {isDone ? (
                      <CheckSquare className="w-5 h-5 text-emerald-500 fill-emerald-500/20" />
                    ) : (
                      <Square className="w-5 h-5 text-muted-foreground" />
                    )}
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="w-4 h-4 text-foreground/70" />
                      <h4 className={`text-base font-medium ${isDone ? "text-foreground font-semibold" : "text-muted-foreground"}`}>
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
