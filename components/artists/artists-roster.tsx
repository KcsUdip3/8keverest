"use client";

import { useState } from "react";
import Image from "next/image";
import { FilterBar } from "@/components/shared/filter-bar";
import { artists } from "@/lib/artists";

const filters = ["All", "Featured", "Label Services", "Self-Distributed"].map((label) => ({ id: label, label }));

export function ArtistsRoster() {
  const [filter, setFilter] = useState("All");
  const visible = artists.filter(
    (artist) => filter === "All" || (filter === "Featured" ? artist.featured : artist.label === filter),
  );

  return (
    <section id="roster" className="wrap section scroll-mt-20">
      <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
        <h2 className="font-display text-display-lg lg:col-span-8">Featured Artists &amp; Creators</h2>
        <p className="max-w-[30rem] text-lead text-bone-soft lg:col-span-4">
          Meet the visionary artists distributing and growing their musical careers through the 8K Everest network.
        </p>
      </div>
      <FilterBar
        label="Filter artists"
        options={filters}
        value={filter}
        onChange={setFilter}
        status={`${visible.length} ${visible.length === 1 ? "artist" : "artists"} shown`}
      />
      <ul className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
        {visible.map((artist, index) => (
          <li key={artist.name} className={index < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
            <div className="relative aspect-[4/5] overflow-hidden bg-surface-raised">
              <Image
                src={artist.image}
                alt={`Portrait of ${artist.name}`}
                fill
                sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>
            <h3 className="font-display mt-5 text-display-sm">{artist.name}</h3>
            <p className="mt-1">{artist.genre}, {artist.label}</p>
            <p className="mt-3 max-w-[34rem] text-bone-soft">{artist.bio}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
