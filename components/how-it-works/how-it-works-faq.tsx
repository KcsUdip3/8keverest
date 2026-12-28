/**
 * how-it-works/how-it-works-faq.tsx
 *
 * Frequently Asked Questions accordion covering music distribution,
 * release lead times, royalties, and metadata standards.
 */

"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";

const faqs = [
  {
    q: "How long does it take for my music to go live on Spotify and Apple Music?",
    a: "Once you submit your release, our QA team audits it within 24 to 48 hours. After ingestion, Spotify and Apple Music typically process tracks in 1 to 3 business days. For playlist editorial pitching, we recommend submitting at least 14 days before your target release date.",
  },
  {
    q: "Do I keep 100% of my royalties and master rights?",
    a: "Yes! 8K Everest distributes your music while leaving you with 100% ownership of your masters and 100% of your net royalties. You can request monthly payouts directly to your bank account or PayPal.",
  },
  {
    q: "Do you provide free ISRC and UPC codes?",
    a: "Yes, 8K Everest automatically generates official, industry-standard ISRC codes for each of your tracks and UPC/EAN barcodes for your albums/EPs at no extra charge. If you already have your own codes, you can input them during upload.",
  },
  {
    q: "What audio formats and cover art dimensions are required?",
    a: "Audio must be uncompressed WAV or FLAC (16-bit or 24-bit, 44.1kHz or higher). Cover art must be a perfect square (recommended 3000 x 3000 pixels) in high-resolution JPG or PNG format, with no blurry text, URLs, social handles, or store logos.",
  },
  {
    q: "Can I distribute music to regional platforms like JioSaavn, Gaana, or Anghami?",
    a: "Absolutely. 8K Everest delivers not just to global giants like Spotify, Apple Music, and YouTube, but also to premier regional DSPs across South Asia, the Middle East, Southeast Asia, and Latin America.",
  },
  {
    q: "How does YouTube Content ID and TikTok monetization work?",
    a: "When you opt into Content ID, we create a digital acoustic fingerprint of your master. Whenever your music is used in any YouTube video or TikTok creation, royalties are automatically generated and credited to your balance.",
  },
];

export function HowItWorksFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 px-6 lg:px-8 bg-muted/20 border-t border-border">
      <div className="max-w-[1000px] mx-auto">
        <div className="text-center mb-16">
          <SectionLabel text="Got Questions?" />
          <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight mt-4 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to know about publishing and monetizing your catalog.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-border/80 rounded-2xl overflow-hidden bg-card transition-all"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/40 transition-colors"
                >
                  <span className="font-display font-medium text-lg text-foreground pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-foreground" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-muted-foreground text-base leading-relaxed border-t border-border/40">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
