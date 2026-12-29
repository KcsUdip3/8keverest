import Image from "next/image";
import { artists } from "@/lib/artists";

const brijesh = artists[0];

export function ArtistsSpotlight() {
  return (
    <section className="bg-surface">
      <figure className="grid items-stretch lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-12 px-[var(--gutter)] py-16 lg:col-span-7 lg:py-28">
          <blockquote className="font-display max-w-[20ch] text-display-md">
            “8K Everest gave us the global reach of a major while letting us stay 100% true to our sound.”
          </blockquote>
          <figcaption className="max-w-[34rem]">
            <span className="block text-lead font-semibold">{brijesh.name}</span>
            <span className="mt-2 block text-bone-soft">{brijesh.bio}</span>
          </figcaption>
        </div>
        <div className="relative min-h-[28rem] lg:col-span-5">
          <Image src={brijesh.image} alt={`Portrait of ${brijesh.name}`} fill sizes="(min-width: 1024px) 42vw, 100vw" className="reveal-image object-cover object-top" />
        </div>
      </figure>
    </section>
  );
}
