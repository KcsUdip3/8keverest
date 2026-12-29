"use client";

import Image from "next/image";
import { useState } from "react";
import { artists } from "@/lib/artists";

const quotes = [
  {
    artist: "Brijesh Shrestha",
    role: "Singer-Songwriter & Producer",
    text: "8K Everest gave our team the release strategy, direct DSP editorial access, and muscle needed to scale across South Asia while keeping 100% of our master rights.",
  },
  {
    artist: "Achurjya Borpatra",
    role: "Folk-Fusion Artist",
    text: "Distributing independently has never been this seamless. Automated metadata checks, lossless audio preservation, and direct monthly payouts on time.",
  },
  {
    artist: "Sushant Khatri",
    role: "Performer & Recording Artist",
    text: "I can focus 100% on creative choreography and audio production. 8K Everest ensures my tracks hit Spotify, Apple Music, and TikTok in record time.",
  },
  {
    artist: "Anxmus",
    role: "Electronic Producer",
    text: "Their YouTube Content ID and synchronized copyright protection claimed thousands in revenue from creator videos that we were previously missing out on.",
  },
  {
    artist: "Santosh Sunar",
    role: "Vocalist & Composer",
    text: "From our first demo upload to worldwide streaming release, the support and transparent analytics gave our indie label complete peace of mind.",
  },
];

export function Quotes() {
  const [index, setIndex] = useState(0);

  return (
    <section className="wrap section" aria-labelledby="quotes-title">
      <h2 id="quotes-title" className="text-lead text-bone-soft">What artists say</h2>
      {/* Every quote shares one grid cell, so switching never moves the page. */}
      <div className="mt-6 grid" aria-live="polite">
        {quotes.map((quote, position) => (
          <figure
            key={quote.artist}
            className={`col-start-1 row-start-1 flex flex-col justify-between gap-8 transition-opacity duration-300 ${
              position === index ? "" : "invisible opacity-0"
            }`}
          >
            <blockquote className="font-display max-w-[30ch] text-display-md">“{quote.text}”</blockquote>
            <figcaption className="text-lg">
              {quote.artist}, <span className="text-bone-soft">{quote.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-3" role="group" aria-label="Choose an artist">
        {quotes.map((quote, position) => {
          const image = artists.find((artist) => artist.name === quote.artist)?.image;
          const active = position === index;
          return (
            <button
              key={quote.artist}
              type="button"
              aria-pressed={active}
              aria-label={`Read the quote from ${quote.artist}`}
              onClick={() => setIndex(position)}
              className={`relative size-14 overflow-hidden outline-offset-4 transition-opacity sm:size-20 ${
                active ? "ring-2 ring-ember ring-offset-4 ring-offset-ground" : "opacity-55 hover:opacity-100"
              }`}
            >
              {image && <Image src={image} alt="" fill sizes="80px" className="object-cover object-top" />}
            </button>
          );
        })}
      </div>
    </section>
  );
}
