"use client";

import { useId, useState } from "react";

const RATE_PER_STREAM = 0.0038;

const payoutFeatures = [
  { title: "Direct Bank & Digital Wallet Payouts", desc: "Get paid automatically each month via direct wire, PayPal, or local banking partners." },
  { title: "Detailed DSP-Level Analytics", desc: "Break down your revenue per song, country, platform, and streaming format in real time." },
  { title: "Zero Yearly Takedown Fees", desc: "Your tracks stay up indefinitely without recurring subscription fees eating into your catalog." },
];

const wholeDollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const count = new Intl.NumberFormat("en-US");

export function DistRoyaltyBreakdown() {
  const [streams, setStreams] = useState(500000);
  const id = useId();
  const earnings = wholeDollars.format(streams * RATE_PER_STREAM);

  return (
    <section id="royalties" className="scroll-mt-24 border-t border-line">
      <div className="wrap section">
        <h2 className="font-display max-w-[16ch] text-display-lg">Keep 100% of what you earn. No hidden fees.</h2>

        <div className="mt-14 grid gap-x-10 gap-y-14 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <label htmlFor={id} className="text-lead">Monthly streams</label>
            <p className="mt-1 text-lead text-bone-soft tabular-nums">{count.format(streams)}</p>
            <input
              id={id}
              type="range"
              min={50000}
              max={5000000}
              step={50000}
              value={streams}
              onChange={(event) => setStreams(Number(event.target.value))}
              aria-valuetext={`${count.format(streams)} streams, about ${earnings} a month`}
              className="mt-4 h-11 w-full cursor-pointer accent-ember"
            />
            <p className="mt-6 text-lead">Estimated monthly royalties</p>
            <output htmlFor={id} className="font-display block text-display-lg text-ember tabular-nums">{earnings}</output>
            <p className="mt-5 max-w-[42rem] text-bone-soft">
              * Based on average blended global DSP streaming rates (~$0.0038/stream). Actual rates vary by platform,
              subscription tier, and listener region.
            </p>
          </div>
          <dl className="lg:col-span-4 lg:col-start-9">
            {payoutFeatures.map((item) => (
              <div key={item.title} className="border-t border-line py-6">
                <dt className="text-lg font-semibold">{item.title}</dt>
                <dd className="mt-2 text-bone-soft">{item.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
