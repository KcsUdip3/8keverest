import Link from "next/link";
import { platformLogos } from "@/components/shared/platform-logos";

export function Stores() {
  return (
    <section className="bg-surface">
      <div className="wrap section-tight">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display max-w-[16ch] text-display-md">Everywhere people listen.</h2>
          <div className="max-w-[30rem]">
            <p className="text-lead text-bone-soft">
              Your music will be available on every major streaming platform and digital store worldwide.
            </p>
            <Link href="/platforms" className="link mt-2 inline-flex min-h-11 items-center">View all platforms</Link>
          </div>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:mt-16 lg:grid-cols-4 lg:gap-y-12">
          {Object.entries(platformLogos).map(([name, logo]) => (
            <li key={name} className="flex items-center gap-3 lg:gap-4">
              <span className="size-7 shrink-0 lg:size-9">{logo}</span>
              <span className="font-display text-[1.375rem] leading-tight lg:text-[1.75rem]">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
