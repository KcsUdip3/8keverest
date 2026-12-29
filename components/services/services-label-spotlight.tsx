import Image from "next/image";
import { Action } from "@/components/shared/action";
import { artists } from "@/lib/artists";

const inclusions = [
  { title: "Dedicated A&R Team", desc: "Direct access to creative strategists and release planners." },
  { title: "Priority DSP Pitching", desc: "Direct relationship with playlist curators worldwide." },
  { title: "Marketing Funding", desc: "Custom marketing advances and campaign execution." },
  { title: "100% Master Retention", desc: "You always retain complete ownership of your master recordings." },
];

const signed = artists[0];

export function ServicesLabelSpotlight() {
  return (
    <section id="label-services" className="scroll-mt-20 bg-surface">
      <div className="grid lg:grid-cols-12">
        <figure className="relative min-h-[26rem] lg:col-span-5">
          <Image src={signed.image} alt={`${signed.name}, a Label Services artist`} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-top" />
          <figcaption className="absolute bottom-4 left-[var(--gutter)] bg-ground px-3 py-1.5 text-sm">
            {signed.name}, Label Services artist
          </figcaption>
        </figure>
        <div className="px-[var(--gutter)] py-16 lg:col-span-7 lg:py-28 lg:pl-16">
          <h2 className="font-display max-w-[18ch] text-display-md">
            Label Services: The power of a major record label with indie freedom.
          </h2>
          <p className="mt-6 max-w-[40rem] text-lead text-bone-soft">
            For established artists and breakthrough talents who have outgrown standard automated distribution. We assign
            a dedicated product manager, fund strategic marketing campaigns, and personally pitch your music to editorial
            curators at Apple Music, Spotify, and YouTube.
          </p>
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {inclusions.map((item) => (
              <div key={item.title}>
                <dt className="text-xl font-semibold">{item.title}</dt>
                <dd className="mt-1.5 text-bone-soft">{item.desc}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Action href="/artists#apply">Apply for Label Services</Action>
            <p>Invitation &amp; Audition Only</p>
          </div>
        </div>
      </div>
    </section>
  );
}
