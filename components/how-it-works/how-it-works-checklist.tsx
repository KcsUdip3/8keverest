"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const checklistItems = [
  { id: "audio", title: "Lossless Audio Master (WAV or FLAC)", desc: "16-bit or 24-bit, 44.1kHz sample rate or higher, non-clipped master file." },
  { id: "art", title: "Cover Artwork (3000 x 3000 px)", desc: "Square JPG/PNG without barcodes, social media handles, price tags, or blur." },
  { id: "meta", title: "Clean Metadata & Contributor Credits", desc: "Correct spellings for featured artists, lyricists, composers, and explicit warning tags." },
  { id: "pitch", title: "Pitch Notes & Marketing Plan", desc: "A brief synopsis of your track, genre mood tags, and promotional roadmap." },
];

export function HowItWorksChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const done = checklistItems.filter((item) => checked[item.id]).length;

  return (
    <section id="checklist" className="scroll-mt-20 bg-surface">
      <div className="wrap section grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-display-md">Pre-Release Launch Checklist</h2>
          <p className="mt-5 max-w-[32rem] text-lead text-bone-soft">
            Verify that your assets meet worldwide DSP requirements. Submitting compliant assets ensures instant approval
            with zero delivery delays.
          </p>
          <p role="status" className="font-display mt-8 text-display-sm">
            {done === checklistItems.length ? "Ready to upload." : `${done} of ${checklistItems.length} checked`}
          </p>
        </div>
        <ul className="lg:col-span-6 lg:col-start-7">
          {checklistItems.map((item) => (
            <li key={item.id} className="border-t border-line-strong">
              <label className="group flex cursor-pointer gap-5 py-6">
                <input
                  type="checkbox"
                  checked={!!checked[item.id]}
                  onChange={(event) => setChecked((prev) => ({ ...prev, [item.id]: event.target.checked }))}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-sm border border-line-strong text-transparent transition-colors group-hover:border-bone peer-checked:border-ember peer-checked:bg-ember peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-bone"
                >
                  <Check className="size-5" strokeWidth={3} />
                </span>
                <span>
                  <span className="block text-xl font-semibold">{item.title}</span>
                  <span className="mt-1 block text-bone-soft">{item.desc}</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
