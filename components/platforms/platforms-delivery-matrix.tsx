const deliveryItems = [
  { name: "Spotify", time: "24 – 48 Hours", status: "Instant DDEX", note: "Spotify for Artists syncs instantly" },
  { name: "Apple Music & iTunes", time: "24 – 48 Hours", status: "Instant DDEX", note: "Lossless ALAC / Spatial Audio supported" },
  { name: "YouTube Music & Content ID", time: "12 – 24 Hours", status: "Fast Track", note: "Automated audio fingerprinting" },
  { name: "Amazon Music", time: "24 – 48 Hours", status: "Instant DDEX", note: "Ultra HD / 3D Audio supported" },
  { name: "TikTok & Instagram Reels", time: "24 Hours", status: "Fast Track", note: "Direct 60s sound clips & full audio" },
  { name: "TIDAL & Deezer", time: "24 – 72 Hours", status: "Standard", note: "Master quality FLAC audio" },
  { name: "JioSaavn & Gaana", time: "48 – 72 Hours", status: "Regional DDEX", note: "Full South Asian distribution" },
  { name: "Anghami & Boomplay", time: "48 – 72 Hours", status: "Regional DDEX", note: "Middle East & African territories" },
];

export function PlatformsDeliveryMatrix() {
  return (
    <section id="delivery" className="scroll-mt-20 bg-surface">
      <div className="wrap section grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-display-md">Estimated Ingestion Turnaround</h2>
          <p className="mt-5 max-w-[30rem] text-lead text-bone-soft">
            Our automated DDEX ingestion pipelines ensure industry-leading delivery speeds to all major DSPs.
          </p>
        </div>
        <table className="w-full border-collapse text-left lg:col-span-8">
          <caption className="sr-only">Estimated delivery time by platform</caption>
          <thead className="sr-only sm:not-sr-only">
            <tr className="text-bone-soft">
              <th scope="col" className="pb-3 font-normal">Platform</th>
              <th scope="col" className="pb-3 font-normal">Time</th>
              <th scope="col" className="hidden pb-3 font-normal md:table-cell">Delivery</th>
            </tr>
          </thead>
          <tbody>
            {deliveryItems.map((item) => (
              <tr key={item.name} className="border-t border-line-strong align-baseline">
                <th scope="row" className="py-5 pr-4 font-normal">
                  <span className="block text-lg font-semibold">{item.name}</span>
                  <span className="text-bone-soft">{item.note}</span>
                </th>
                <td className="font-display py-5 pr-4 text-display-sm whitespace-nowrap text-ember">
                  {item.time.replace(" Hours", "").replace(" – ", "–")} <span className="text-lg text-bone">hours</span>
                </td>
                <td className="hidden py-5 text-bone-soft md:table-cell">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
