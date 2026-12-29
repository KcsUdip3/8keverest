import Image from "next/image";
import Link from "next/link";
import audit from "@/public/images/audit.jpeg";
import encrypted from "@/public/images/encrypted.jpeg";
import whale from "@/public/images/whale.jpeg";

const supporting = [
  {
    title: "Real-time analytics",
    text: "Track performance, audience data, and revenue across every platform from one transparent dashboard.",
    image: audit,
  },
  {
    title: "Content protection",
    text: "Advanced content ID and rights management help safeguard your music from unauthorized use.",
    image: encrypted,
  },
];

export function Offer() {
  return (
    <section>
      <div className="relative isolate overflow-hidden">
        <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[2/1]">
          <Image src={whale} alt="" fill sizes="100vw" className="engraving drift object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--ground)_4%,transparent_50%,transparent_80%,var(--ground))]" />
        </div>
        <div className="wrap relative -mt-16 grid gap-6 lg:-mt-40 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-display-lg lg:col-span-7">Your music, on 150+ platforms.</h2>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-lead text-bone">
              Deliver your music to 150+ streaming platforms worldwide, including Spotify, Apple Music, YouTube Music,
              and more.
            </p>
            <Link href="/distribution" className="link mt-3 inline-flex min-h-11 items-center">How distribution works</Link>
          </div>
        </div>
      </div>

      <div className="wrap section grid gap-x-10 gap-y-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-display text-display-xl whitespace-nowrap text-ember">24–48</p>
          <h3 className="font-display mt-2 text-display-sm">hours from upload to live</h3>
          <p className="mt-4 max-w-[28rem] text-lead text-bone-soft">
            Get your music live within 24–48 hours with a simple upload process built for independent artists and labels.
          </p>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:pt-10">
          {supporting.map((item) => (
            <div key={item.title}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" className="engraving object-cover" />
              </div>
              <h3 className="font-display mt-5 text-display-sm">{item.title}</h3>
              <p className="mt-2 max-w-[26rem] text-bone-soft">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
