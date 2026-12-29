import Image from "next/image";
import realtime from "@/public/images/realtime.jpeg";

const techSpecs = [
  {
    title: "Dolby Atmos & Spatial Audio",
    desc: "Submit immersive multi-channel ADM BWF files for Apple Music, Amazon Music, and TIDAL spatial listening experiences.",
  },
  {
    title: "Apple Digital Masters (ADM)",
    desc: "Maintain highest audio fidelity with accredited Apple Digital Masters delivery standards.",
  },
  {
    title: "Synced Lyrics & Musixmatch",
    desc: "Synchronize word-by-word lyrics across Instagram Stories, Spotify, and Apple Music player interfaces.",
  },
  {
    title: "Spotify Canvas & Short Videos",
    desc: "Deliver 9:16 looping vertical video visuals directly to your Spotify song player screens.",
  },
];

export function PlatformsTechFeatures() {
  return (
    <section>
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[1374/446]">
        <Image src={realtime} alt="" fill sizes="100vw" className="engraving drift object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--ground),transparent_35%,transparent_75%,var(--ground))]" />
      </div>
      <div className="wrap section-tight pb-24 lg:pb-36">
        <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-display-md lg:col-span-7">
            Built for modern listening formats &amp; social features.
          </h2>
          <p className="max-w-[32rem] text-lead text-bone-soft lg:col-span-4 lg:col-start-9">
            We support all advanced audio technologies and interactive visual enhancements required by leading DSPs today.
          </p>
        </div>
        <dl className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {techSpecs.map((spec) => (
            <div key={spec.title}>
              <dt className="text-xl leading-snug font-semibold">{spec.title}</dt>
              <dd className="mt-3 text-bone-soft">{spec.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
