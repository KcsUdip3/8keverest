/**
 * how-it-works/how-it-works-timeline.tsx
 *
 * Interactive 5-step release journey with selectable step cards,
 * spec badges, and detailed action items.
 */

"use client";

import { useState } from "react";
import { UserCheck, UploadCloud, ShieldCheck, Radio, Wallet, Check } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";

const steps = [
  {
    number: "01",
    title: "Create your artist profile",
    subtitle: "Quick setup in under 2 minutes",
    icon: UserCheck,
    description:
      "Sign up as a solo artist, band, or independent record label. Set up your artist identifiers, Spotify URI, Apple Music Artist ID, and payout banking details.",
    points: [
      "Connect existing Spotify & Apple Music artist profiles",
      "Assign label imprint name or self-distribute",
      "Add tax details & secure bank/PayPal payout info",
    ],
  },
  {
    number: "02",
    title: "Upload tracks & cover art",
    subtitle: "Lossless audio & high-res artwork",
    icon: UploadCloud,
    description:
      "Upload your uncompressed WAV or FLAC audio masters along with square 3000x3000px cover artwork. Input metadata like song titles, featured artists, songwriters, and producers.",
    points: [
      "Lossless WAV / FLAC up to 24-bit 96kHz supported",
      "Automatic free ISRC and UPC code generation",
      "Set release dates, pre-order windows & pricing tier",
    ],
  },
  {
    number: "03",
    title: "Quality Control & Metadata Audit",
    subtitle: "Strict compliance before ingestion",
    icon: ShieldCheck,
    description:
      "Our dedicated content operations team audits every release to ensure flawless formatting, accurate capitalization, explicit lyrics tags, and lossless audio standards.",
    points: [
      "Audited against Apple Music & Spotify Style Guides",
      "Sample clearance & audio integrity check",
      "Instant notification if any metadata needs adjustment",
    ],
  },
  {
    number: "04",
    title: "Global DSP Ingestion & Pitching",
    subtitle: "Delivered to 150+ music services",
    icon: Radio,
    description:
      "Your release is securely delivered via high-speed DDEX feeds to Spotify, Apple Music, YouTube Music, Amazon Music, TikTok, Instagram Reels, and regional streaming giants.",
    points: [
      "Direct DDEX XML feeds for fastest delivery",
      "Pitch for editorial playlist consideration in advance",
      "Content ID protection activated on YouTube & TikTok",
    ],
  },
  {
    number: "05",
    title: "Monthly Royalties & Analytics",
    subtitle: "Transparent accounting & 100% payouts",
    icon: Wallet,
    description:
      "Access daily stream trend metrics and comprehensive monthly earnings statements. Withdraw your revenue directly with zero distributor commission deduction.",
    points: [
      "Real-time listener geo-location & playlist tracking",
      "Automated monthly payments to your chosen bank account",
      "Split payments automatically with collaborators",
    ],
  },
];

export function HowItWorksTimeline() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-24 px-6 lg:px-8 bg-background">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel text="The Release Journey" />

        <div className="mt-8 mb-16 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight mb-4">
            How your music goes from local studio to worldwide listeners.
          </h2>
          <p className="text-muted-foreground text-lg">
            Our automated release pipeline combined with human quality assurance guarantees your music arrives on time, looking and sounding flawless.
          </p>
        </div>

        {/* Step Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-10">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isSelected = activeStep === idx;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className={`p-5 rounded-2xl text-left transition-all border ${
                  isSelected
                    ? "bg-foreground text-background border-foreground shadow-lg"
                    : "bg-muted/40 hover:bg-muted text-foreground border-border/60"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-mono font-bold ${isSelected ? "text-background/70" : "text-muted-foreground"}`}>
                    {step.number}
                  </span>
                  <Icon className={`w-4 h-4 ${isSelected ? "text-background" : "text-muted-foreground"}`} />
                </div>
                <div className="font-display font-medium text-sm line-clamp-1">{step.title}</div>
              </button>
            );
          })}
        </div>

        {/* Active Step Detailed Card */}
        <div className="p-8 md:p-12 rounded-3xl bg-muted/30 border border-border/80">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/10 text-foreground text-xs font-mono">
                <span>STEP {steps[activeStep].number}</span>
                <span>•</span>
                <span>{steps[activeStep].subtitle}</span>
              </div>

              <h3 className="text-2xl md:text-4xl font-display font-medium text-foreground">
                {steps[activeStep].title}
              </h3>

              <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                {steps[activeStep].description}
              </p>

              <div className="pt-4 space-y-3">
                {steps[activeStep].points.map((point, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-foreground text-background flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-sm md:text-base text-foreground/90 font-medium">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 p-8 rounded-2xl bg-background border border-border/80 shadow-md">
              <span className="text-xs uppercase font-mono tracking-widest text-muted-foreground block mb-4">
                Step Checklist & Expectations
              </span>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between py-2 border-b border-border/60">
                  <span className="text-muted-foreground">Estimated Time:</span>
                  <span className="font-mono font-medium text-foreground">2–5 minutes</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/60">
                  <span className="text-muted-foreground">Audio Formats:</span>
                  <span className="font-mono font-medium text-foreground">WAV / FLAC (Lossless)</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/60">
                  <span className="text-muted-foreground">Artwork Specs:</span>
                  <span className="font-mono font-medium text-foreground">3000 x 3000 px JPG/PNG</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">Barcode / ISRC:</span>
                  <span className="font-mono font-medium text-emerald-600 dark:text-emerald-400">Included Free</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
