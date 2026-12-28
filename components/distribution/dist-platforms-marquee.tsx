/**
 * distribution/dist-platforms-marquee.tsx
 *
 * Infinite horizontal marquee of platform names.
 * Two rows run in opposite directions for visual depth.
 * Uses the global .marquee and .marquee-reverse CSS animations
 * already defined in globals.css.
 */

const row1 = [
  "Spotify", "Apple Music", "YouTube Music", "Amazon Music",
  "TikTok", "Deezer", "Tidal", "SoundCloud",
];

const row2 = [
  "Pandora", "iHeartRadio", "Shazam", "Facebook Music",
  "Instagram", "Napster", "Wynk Music", "Anghami",
];

export function DistPlatformsMarquee() {
  return (
    <section className="py-20 overflow-hidden border-t border-b border-foreground/10">
      <p className="text-center text-xs font-mono text-muted-foreground mb-10 tracking-widest uppercase">
        Distributed on 150+ platforms including
      </p>

      {/* Row 1 — left */}
      <div className="flex gap-0 mb-6">
        <div className="flex gap-16 items-center marquee shrink-0">
          {[...row1, ...row1].map((p, i) => (
            <span key={i} className="text-3xl font-display text-muted-foreground/60 whitespace-nowrap">
              {p}
            </span>
          ))}
        </div>
      </div>

      {/* Row 2 — right */}
      <div className="flex gap-0">
        <div className="flex gap-16 items-center marquee-reverse shrink-0">
          {[...row2, ...row2].map((p, i) => (
            <span key={i} className="text-3xl font-display text-muted-foreground/40 whitespace-nowrap">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
