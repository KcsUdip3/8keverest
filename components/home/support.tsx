import Image from "next/image";
import { Action } from "@/components/shared/action";
import permission from "@/public/images/permission.jpeg";

const growth = [
  { title: "Playlist pitching", text: "Strategic playlist placement to maximize your reach." },
  { title: "PR & media outreach", text: "Get your music featured in blogs, magazines, and podcasts." },
  { title: "Live performance support", text: "Booking assistance and tour support to connect with fans." },
  { title: "Radio promotion", text: "Radio plugging services for terrestrial and online radio." },
];

export function Support() {
  return (
    <section className="wrap section">
      <div className="grid items-center gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-display-lg">Support for your journey.</h2>
          <div className="mt-7 max-w-[34rem] space-y-4 text-lead text-bone-soft">
            <p>
              For artists aiming at a Label Services deal, we provide one-on-one support with time planning, digital
              marketing, sync representation, and custom support.
            </p>
            <p>Years of experience guide every artist partnership, from planning to promotion and organization.</p>
          </div>
          <Action href="/services#label-services" variant="outline" className="mt-8">Explore Label Services</Action>
        </div>
        <div className="relative -mx-[var(--gutter)] aspect-[4/3] lg:col-span-7 lg:mr-[calc(var(--gutter)*-1)] lg:ml-0">
          <Image src={permission} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="engraving object-cover" />
        </div>
      </div>

      <div className="mt-20 grid gap-x-10 gap-y-10 lg:mt-32 lg:grid-cols-12">
        <h3 className="font-display text-display-md lg:col-span-4">Build your audience. Grow your career.</h3>
        <dl className="lg:col-span-7 lg:col-start-6">
          {growth.map((item) => (
            <div key={item.title} className="grid gap-x-8 gap-y-1 border-t border-line py-6 sm:grid-cols-2">
              <dt className="font-display text-display-sm">{item.title}</dt>
              <dd className="text-lg text-bone-soft">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
