const services = [
  {
    title: "Full-Suite Label Services",
    badge: "Premier",
    description:
      "A customized partnership for high-impact releases. Gain dedicated A&R consulting, global PR strategies, DSP editorial positioning, and custom marketing budgets without giving up your catalog ownership.",
    features: [
      "Dedicated A&R & Release Manager",
      "Direct DSP Editorial Pitching",
      "Budget advances & tailored marketing funding",
    ],
  },
  {
    title: "Global Digital Distribution",
    badge: "Core",
    description:
      "Deliver your music to 150+ digital stores and streaming platforms worldwide. Automatic ISRC assignment, lossless audio delivery, and 100% royalty retention with monthly accounting.",
    features: [
      "Spotify, Apple Music, TikTok, Amazon Music",
      "Fast 24-48h quality review turnaround",
      "Real-time stream and listener telemetry",
    ],
  },
  {
    title: "Sync Licensing & Placements",
    badge: "Growth",
    description:
      "Connect your master recordings with music supervisors across films, Netflix/Amazon series, television shows, video games, and international commercial advertising campaigns.",
    features: [
      "Direct pitching to global music supervisors",
      "One-stop master & publishing pre-cleared pitching",
      "Upfront sync fee + backend performance royalties",
    ],
  },
  {
    title: "Marketing & Playlist Strategy",
    badge: "Visibility",
    description:
      "Data-driven marketing and influencer campaigns designed to trigger streaming algorithm pick-ups (Discover Weekly, Release Radar) and high-engagement social trends.",
    features: [
      "Algorithmic trigger campaigns & TikTok seeding",
      "Official playlist editorial pitching",
      "Custom pre-save landing pages with retargeting pixels",
    ],
  },
  {
    title: "YouTube MCN & Content ID",
    badge: "Protection",
    description:
      "Monetize user-generated videos using your music across YouTube, Facebook, and Instagram. Prevent unauthorized re-uploads and claim missed ad revenue automatically.",
    features: [
      "Official Artist Channel (OAC) verification & merge",
      "Automated acoustic fingerprinting across YouTube",
      "AdSense & micro-sync revenue collection",
    ],
  },
  {
    title: "Physical & Merchandise",
    badge: "D2C",
    description:
      "Short-run vinyl pressing, custom CD manufacturing, and direct-to-fan global e-commerce fulfillment to maximize collector revenue.",
    features: [
      "Eco-vinyl pressing & bespoke packaging design",
      "Global warehousing and direct-to-fan fulfillment",
      "Bandcamp and Shopify automated integration",
    ],
  },
];

export function ServicesGrid() {
  return (
    <section id="services-grid" className="wrap section scroll-mt-20">
      <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
        <h2 className="font-display text-display-md lg:col-span-7">
          Everything an artist or label needs to scale globally.
        </h2>
        <p className="max-w-[30rem] text-lead text-bone-soft lg:col-span-4 lg:col-start-9">
          Choose standalone distribution or tap into our full suite of boutique label and publisher services.
        </p>
      </div>
      <div className="mt-14 lg:mt-20">
        {services.map((service) => (
          <article key={service.title} className="grid gap-x-10 gap-y-4 border-t border-line py-8 lg:grid-cols-12 lg:py-11">
            <h3 className="font-display text-display-sm lg:col-span-4">{service.title}</h3>
            <p className="max-w-[38rem] text-lg lg:col-span-5">{service.description}</p>
            <ul className="space-y-2 text-bone-soft lg:col-span-3">
              {service.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
