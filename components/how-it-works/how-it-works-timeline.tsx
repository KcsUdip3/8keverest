const steps = [
  {
    number: "01",
    title: "Create your artist profile",
    subtitle: "Quick setup in under 2 minutes",
    description:
      "Sign up as a solo artist, band, or independent record label. Set up your artist identifiers, Spotify URI, Apple Music Artist ID, and payout banking details.",
    points: [
      "Connect existing Spotify & Apple Music artist profiles",
      "Assign label imprint name or self-distribute",
      "Add tax details & secure bank/PayPal payout info",
    ],
  },
  {
    number: "02",
    title: "Upload tracks & cover art",
    subtitle: "Lossless audio & high-res artwork",
    description:
      "Upload your uncompressed WAV or FLAC audio masters along with square 3000x3000px cover artwork. Input metadata like song titles, featured artists, songwriters, and producers.",
    points: [
      "Lossless WAV / FLAC up to 24-bit 96kHz supported",
      "Automatic free ISRC and UPC code generation",
      "Set release dates, pre-order windows & pricing tier",
    ],
  },
  {
    number: "03",
    title: "Quality Control & Metadata Audit",
    subtitle: "Strict compliance before ingestion",
    description:
      "Our dedicated content operations team audits every release to ensure flawless formatting, accurate capitalization, explicit lyrics tags, and lossless audio standards.",
    points: [
      "Audited against Apple Music & Spotify Style Guides",
      "Sample clearance & audio integrity check",
      "Instant notification if any metadata needs adjustment",
    ],
  },
  {
    number: "04",
    title: "Global DSP Ingestion & Pitching",
    subtitle: "Delivered to 150+ music services",
    description:
      "Your release is securely delivered via high-speed DDEX feeds to Spotify, Apple Music, YouTube Music, Amazon Music, TikTok, Instagram Reels, and regional streaming giants.",
    points: [
      "Direct DDEX XML feeds for fastest delivery",
      "Pitch for editorial playlist consideration in advance",
      "Content ID protection activated on YouTube & TikTok",
    ],
  },
  {
    number: "05",
    title: "Monthly Royalties & Analytics",
    subtitle: "Transparent accounting & 100% payouts",
    description:
      "Access daily stream trend metrics and comprehensive monthly earnings statements. Withdraw your revenue directly with zero distributor commission deduction.",
    points: [
      "Real-time listener geo-location & playlist tracking",
      "Automated monthly payments to your chosen bank account",
      "Split payments automatically with collaborators",
    ],
  },
];

export function HowItWorksTimeline() {
  return (
    <section className="wrap section">
      <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
        <h2 className="font-display text-display-md lg:col-span-7">
          How your music goes from local studio to worldwide listeners.
        </h2>
        <p className="max-w-[32rem] text-lead text-bone-soft lg:col-span-4 lg:col-start-9">
          Our automated release pipeline combined with human quality assurance guarantees your music arrives on time,
          looking and sounding flawless.
        </p>
      </div>
      <ol className="mt-16 lg:mt-24">
        {steps.map((step, index) => (
          <li key={step.title} className="grid gap-x-10 gap-y-5 border-t border-line py-10 lg:grid-cols-12 lg:py-14">
            <span aria-hidden="true" className="font-display text-display-lg text-ember lg:col-span-3">{index + 1}</span>
            <div className="lg:col-span-5">
              <h3 className="font-display text-display-md">{step.title}</h3>
              <p className="mt-2 text-lead">{step.subtitle}</p>
              <p className="mt-4 max-w-[36rem] text-lg text-bone-soft">{step.description}</p>
            </div>
            <ul className="space-y-3 lg:col-span-3 lg:col-start-10 lg:pt-3">
              {step.points.map((point) => (
                <li key={point} className="border-l-2 border-ember pl-4">{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
