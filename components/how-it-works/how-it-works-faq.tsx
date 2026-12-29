const faqs = [
  {
    q: "How long does it take for my music to go live on Spotify and Apple Music?",
    a: "Once you submit your release, our QA team audits it within 24 to 48 hours. After ingestion, Spotify and Apple Music typically process tracks in 1 to 3 business days. For playlist editorial pitching, we recommend submitting at least 14 days before your target release date.",
  },
  {
    q: "Do I keep 100% of my royalties and master rights?",
    a: "Yes! 8K Everest distributes your music while leaving you with 100% ownership of your masters and 100% of your net royalties. You can request monthly payouts directly to your bank account or PayPal.",
  },
  {
    q: "Do you provide free ISRC and UPC codes?",
    a: "Yes, 8K Everest automatically generates official, industry-standard ISRC codes for each of your tracks and UPC/EAN barcodes for your albums/EPs at no extra charge. If you already have your own codes, you can input them during upload.",
  },
  {
    q: "What audio formats and cover art dimensions are required?",
    a: "Audio must be uncompressed WAV or FLAC (16-bit or 24-bit, 44.1kHz or higher). Cover art must be a perfect square (recommended 3000 x 3000 pixels) in high-resolution JPG or PNG format, with no blurry text, URLs, social handles, or store logos.",
  },
  {
    q: "Can I distribute music to regional platforms like JioSaavn, Gaana, or Anghami?",
    a: "Absolutely. 8K Everest delivers not just to global giants like Spotify, Apple Music, and YouTube, but also to premier regional DSPs across South Asia, the Middle East, Southeast Asia, and Latin America.",
  },
  {
    q: "How does YouTube Content ID and TikTok monetization work?",
    a: "When you opt into Content ID, we create a digital acoustic fingerprint of your master. Whenever your music is used in any YouTube video or TikTok creation, royalties are automatically generated and credited to your balance.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export function HowItWorksFaq() {
  return (
    <section id="faq" className="wrap section scroll-mt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <h2 className="font-display text-display-lg">Frequently Asked Questions</h2>
      <p className="mt-5 max-w-[36rem] text-lead text-bone-soft">
        Everything you need to know about publishing and monetizing your catalog.
      </p>
      <div className="mt-14 border-b border-line lg:ml-[33.333%]">
        {faqs.map((faq, index) => (
          <details key={faq.q} open={index === 0} className="group border-t border-line">
            <summary className="flex min-h-11 cursor-pointer list-none items-baseline justify-between gap-6 py-6 text-xl font-semibold transition-colors hover:text-ember [&::-webkit-details-marker]:hidden">
              {faq.q}
              <span aria-hidden="true" className="font-display shrink-0 text-3xl leading-none text-ember transition-transform duration-200 group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-[42rem] pb-8 text-lg text-bone-soft">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
