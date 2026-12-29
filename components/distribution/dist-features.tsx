const features = [
  {
    title: "150+ Platforms",
    description:
      "Reach every corner of the world — Spotify, Apple Music, YouTube Music, TikTok, Deezer, Tidal, Amazon Music, regional powerhouses, and 130+ more.",
  },
  {
    title: "24–48 Hour Delivery",
    description:
      "From upload to live faster than anywhere else. We handle all platform encoding, metadata validation, and delivery automatically.",
  },
  {
    title: "Real-Time Analytics",
    description:
      "Monitor streams, saves, downloads, and royalties across every platform in a single transparent dashboard updated daily.",
  },
  {
    title: "Content ID Protection",
    description:
      "Advanced YouTube Content ID and multi-platform content protection ensures your music earns from every use, everywhere, always.",
  },
  {
    title: "100% Royalty Retention",
    description:
      "Every cent you earn is yours. We never take a cut of your streaming revenue. Unlimited releases, unlimited earnings.",
  },
  {
    title: "No Hidden Fees",
    description:
      "Simple, transparent pricing. One annual plan covers unlimited releases, unlimited artists, unlimited platforms — no surprises.",
  },
];

export function DistFeatures() {
  return (
    <section className="wrap section grid gap-x-10 gap-y-12 lg:grid-cols-12">
      <h2 className="font-display text-display-lg lg:col-span-5">
        <span className="lg:sticky lg:top-28 lg:block">Everything you need</span>
      </h2>
      <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
        {features.map((feature) => (
          <div key={feature.title} className="border-t border-line pt-5 pb-10">
            <dt className="font-display text-display-sm">{feature.title}</dt>
            <dd className="mt-3 max-w-[30rem] text-bone-soft">{feature.description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
