import Image, { type StaticImageData } from "next/image";
import { Action } from "./action";

interface HeroAction {
  label: string;
  href: string;
}

interface PageHeroProps {
  /** Each entry is one line of the headline on wide screens. */
  lines: string[];
  description: string;
  image: string | StaticImageData;
  imageAlt?: string;
  /** "engraving" lets black artwork melt into the ground; "photo" shows it as a framed picture. */
  treatment?: "engraving" | "photo";
  imagePosition?: string;
  primary: HeroAction;
  secondary?: HeroAction;
}

export function PageHero({
  lines,
  description,
  image,
  imageAlt = "",
  treatment = "engraving",
  imagePosition = "50% 50%",
  primary,
  secondary,
}: PageHeroProps) {
  const actions = (
    <div className="flex flex-wrap gap-3">
      <Action href={primary.href}>{primary.label}</Action>
      {secondary && <Action href={secondary.href} variant="outline">{secondary.label}</Action>}
    </div>
  );
  const title = (
    <h1 className="title-in font-display text-display-lg">
      {lines.map((line) => (
        <span key={line} className="block">{line} </span>
      ))}
    </h1>
  );

  if (treatment === "photo") {
    return (
      <section className="wrap grid gap-x-10 gap-y-10 pt-28 pb-16 lg:grid-cols-12 lg:pt-36">
        <div className="flex flex-col justify-end gap-8 lg:col-span-7 lg:pb-6">
          {title}
          <p className="max-w-[34rem] text-lead text-bone-soft">{description}</p>
          {actions}
        </div>
        <div className="relative aspect-[4/5] max-h-[80svh] w-full overflow-hidden lg:col-span-5">
          <Image
            src={image}
            alt={imageAlt}
            fill
            preload
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
            style={{ objectPosition: imagePosition }}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="relative isolate flex min-h-[min(92svh,60rem)] flex-col justify-end overflow-hidden pt-28">
      <div className="absolute inset-x-0 top-0 -z-10 h-[62%] lg:left-[22%] lg:h-full">
        <Image
          src={image}
          alt={imageAlt}
          fill
          preload
          sizes="(min-width: 1024px) 78vw, 100vw"
          className="object-cover"
          style={{ objectPosition: imagePosition }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--ground),transparent_55%)] lg:bg-[linear-gradient(to_top,var(--ground)_10%,transparent_68%),linear-gradient(to_right,var(--ground),transparent_45%)]" />
        {/* Keeps the navigation and the copy readable over the busiest artwork. */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ground to-transparent" />
        <div className="absolute right-0 bottom-0 hidden h-3/5 w-3/5 bg-[radial-gradient(closest-side_at_60%_70%,color-mix(in_srgb,var(--ground)_82%,transparent),transparent)] lg:block" />
      </div>
      <div className="wrap grid items-end gap-8 pb-12 lg:grid-cols-12 lg:pb-16">
        <div className="lg:col-span-8">{title}</div>
        <div className="space-y-7 lg:col-span-4">
          <p className="text-lead text-bone">{description}</p>
          {actions}
        </div>
      </div>
    </section>
  );
}
