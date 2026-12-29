import Image from "next/image";
import Link from "next/link";
import { artists, type Artist } from "@/lib/artists";

const byName = (start: string) => artists.find((artist) => artist.name.startsWith(start)) as Artist;

function Portrait({
  artist,
  className,
  ratio,
  sizes,
  position = "50% 25%",
}: {
  artist: Artist;
  className?: string;
  ratio: string;
  sizes: string;
  position?: string;
}) {
  return (
    <figure className={className}>
      <div className={`reveal-image relative overflow-hidden bg-surface ${ratio}`}>
        <Image
          src={artist.image}
          alt={`Portrait of ${artist.name}`}
          fill
          sizes={sizes}
          className="drift object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      <figcaption className="mt-3">
        <span className="font-display block text-display-sm">{artist.name}</span>
        <span className="text-bone-soft">{artist.genre}</span>
      </figcaption>
    </figure>
  );
}

export function Artists() {
  const anxmus = byName("Anxmus");
  return (
    <section className="wrap section">
      <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
        <Portrait
          artist={byName("Sushant")}
          className="col-span-2 lg:col-span-6 lg:row-span-2"
          ratio="aspect-[4/5]"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
        <div className="col-span-2 row-start-1 lg:col-span-6 lg:col-start-7">
          <h2 className="font-display text-display-lg">Voices that move the world.</h2>
          <p className="mt-6 max-w-[34rem] text-lead text-bone-soft">
            From R&amp;B in Kathmandu to folk fusion from Northeast India, these are some of the artists who release
            with 8K Everest.
          </p>
          <Link href="/artists" className="link mt-4 inline-flex min-h-11 items-center">See the full roster</Link>
        </div>
        <Portrait
          artist={byName("Achurjya")}
          className="col-span-2 sm:col-span-1 lg:col-span-4 lg:col-start-8"
          ratio="aspect-[4/5]"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        <Portrait
          artist={byName("Santosh")}
          className="lg:col-span-3 lg:col-start-2"
          ratio="aspect-square"
          sizes="(min-width: 1024px) 25vw, 50vw"
        />
        <Portrait
          artist={byName("Brijesh")}
          className="lg:col-span-5 lg:col-start-6"
          ratio="aspect-square"
          sizes="(min-width: 1024px) 42vw, 50vw"
        />
        {/* The only file we have for Anxmus is 160px wide, so it stays small. */}
        <figure className="col-span-2 flex items-center gap-4 lg:col-span-2 lg:flex-col lg:items-start lg:self-end">
          <Image src={anxmus.image} alt={`Portrait of ${anxmus.name}`} width={112} height={112} className="size-28 object-cover" />
          <figcaption>
            <span className="font-display block text-display-sm">{anxmus.name}</span>
            <span className="text-bone-soft">{anxmus.genre}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
