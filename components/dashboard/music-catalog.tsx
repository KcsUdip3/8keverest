"use client";

import { useState } from "react";
import { Album, Search } from "lucide-react";
import { Card, StatusBadge } from "@/components/dashboard/dashboard-ui";

const catalog = [
  { title: "Himalayan Echoes", type: "Single", date: "Sep 18, 2026", status: "Live", streams: "92,841" },
  { title: "Midnight in Kathmandu", type: "EP · 5 tracks", date: "Aug 02, 2026", status: "Live", streams: "61,402" },
  { title: "Above the Clouds", type: "Single", date: "Oct 11, 2026", status: "In review", streams: "—" },
  { title: "Golden Prayer Flags", type: "Album · 9 tracks", date: "Mar 14, 2026", status: "Live", streams: "214,092" },
];

const filters = ["All", "Live", "In review", "Drafts"];

export function MusicCatalog({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState("All");
  const needle = query.trim().toLowerCase();
  const visible = catalog.filter(
    (item) => (filter === "All" || item.status === filter) && item.title.toLowerCase().includes(needle),
  );

  return (
    <Card className="mt-9 overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-line p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative lg:w-80">
          <Search aria-hidden="true" className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-bone-soft" />
          <input
            type="search"
            aria-label="Search your music"
            placeholder="Search your music"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="control"
            style={{ paddingLeft: "2.75rem" }}
          />
        </div>
        <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={`min-h-11 rounded-sm border px-4 text-sm transition-colors ${filter === item ? "border-bone bg-bone text-ink" : "border-line-strong text-bone-soft hover:border-bone hover:text-bone"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">{visible.length} releases shown</p>
      {visible.length ? (
        <ul>
          {visible.map((item) => (
            <li key={item.title} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line p-5 last:border-0 md:grid-cols-[auto_1.5fr_1fr_1fr_7rem]">
              <span className="flex size-14 items-center justify-center rounded-sm bg-surface-raised">
                <Album aria-hidden="true" className="size-5 text-ember" />
              </span>
              <div>
                <h2 className="font-semibold">{item.title}</h2>
                <p className="text-sm text-bone-soft">{item.type}</p>
              </div>
              <span className="hidden text-sm text-bone-soft md:block">{item.date}</span>
              <span className="hidden text-sm text-bone-soft md:block">{item.streams} streams</span>
              <StatusBadge status={item.status} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="p-8 text-bone-soft">No releases match. Try another title or status.</p>
      )}
    </Card>
  );
}
