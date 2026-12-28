/**
 * distribution/dist-royalty-breakdown.tsx
 *
 * Visual royalty calculator & guarantee section.
 * Artists keep 100% of earnings with monthly payouts and transparent accounting.
 */

"use client";

import { useState } from "react";
import { CheckCircle2, DollarSign, Zap, BarChart, ShieldAlert } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";

export function DistRoyaltyBreakdown() {
  const [streamCount, setStreamCount] = useState<number>(500000);

  // Approx payout calculations
  const estimatedPayout = ((streamCount * 0.0038)).toFixed(0);

  return (
    <section className="py-24 px-6 lg:px-8 bg-background border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel text="Transparent Financials" />

        <div className="grid lg:grid-cols-2 gap-16 items-center mt-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight mb-6">
              Keep 100% of what you earn. No hidden fees.
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Unlike traditional distributors that take cut percentages or charge ongoing renewal fees per track, 8K Everest gives you complete ownership and direct monthly royalty payouts.
            </p>

            <div className="space-y-4">
              {[
                { title: "Direct Bank & Digital Wallet Payouts", desc: "Get paid automatically each month via direct wire, PayPal, or local banking partners." },
                { title: "Detailed DSP-Level Analytics", desc: "Break down your revenue per song, country, platform, and streaming format in real time." },
                { title: "Zero Yearly Takedown Fees", desc: "Your tracks stay up indefinitely without recurring subscription fees eating into your catalog." },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-xl bg-muted/40 border border-border/50">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-foreground text-base mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-neutral-900 text-white border border-neutral-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono">Royalty Simulator</span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-mono font-medium">100% Artist Share</span>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-sm text-neutral-300">Monthly Streams:</span>
                  <span className="text-xl font-mono font-bold text-white">{streamCount.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={50000}
                  max={5000000}
                  step={50000}
                  value={streamCount}
                  onChange={(e) => setStreamCount(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-neutral-800 h-2 rounded-lg cursor-pointer"
                />
              </div>

              <div className="pt-6 border-t border-neutral-800 grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-neutral-950/60 border border-neutral-800/80">
                  <span className="text-xs text-neutral-400 block mb-1">Estimated Payout</span>
                  <span className="text-3xl font-display font-bold text-emerald-400">${Number(estimatedPayout).toLocaleString()}</span>
                  <span className="text-[11px] text-neutral-500 block mt-1">USD / month</span>
                </div>
                <div className="p-4 rounded-2xl bg-neutral-950/60 border border-neutral-800/80">
                  <span className="text-xs text-neutral-400 block mb-1">Distributor Cut</span>
                  <span className="text-3xl font-display font-bold text-white">$0.00</span>
                  <span className="text-[11px] text-neutral-500 block mt-1">Zero commission</span>
                </div>
              </div>

              <p className="text-xs text-neutral-400 leading-relaxed italic">
                * Based on average blended global DSP streaming rates (~$0.0038/stream). Actual rates vary by platform, subscription tier, and listener region.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
