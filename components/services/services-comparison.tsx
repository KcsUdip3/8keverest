import { Check } from "lucide-react";
import { Action } from "@/components/shared/action";

const tiers = [
  {
    feature: "Distribution to 150+ DSPs",
    self: true,
    label: true,
  },
  {
    feature: "Keep 100% Master Ownership",
    self: true,
    label: true,
  },
  {
    feature: "Free ISRC & UPC Codes",
    self: true,
    label: true,
  },
  {
    feature: "YouTube Content ID & TikTok Monetization",
    self: true,
    label: true,
  },
  {
    feature: "Dedicated A&R / Product Manager",
    self: false,
    label: true,
  },
  {
    feature: "Direct DSP Playlist Editorial Pitching",
    self: false,
    label: true,
  },
  {
    feature: "Funded Marketing & Digital Ad Campaigns",
    self: false,
    label: true,
  },
  {
    feature: "Radio & PR Global Outreach",
    self: false,
    label: true,
  },
  {
    feature: "Sync & Brand Placement Representation",
    self: "Optional Add-on",
    label: "Included",
  },
];

function Value({ value }: { value: boolean | string }) {
  if (typeof value === "string") return <>{value}</>;
  return value ? (
    <>
      <Check aria-hidden="true" className="size-6 text-ember" strokeWidth={2.5} />
      <span className="sr-only">Included</span>
    </>
  ) : (
    <span className="text-bone-soft">Not included</span>
  );
}

export function ServicesComparison() {
  return (
    <section id="comparison" className="wrap section scroll-mt-20">
      <h2 className="font-display text-display-lg">Compare Our Service Models</h2>
      <table className="mt-12 w-full table-fixed border-collapse text-left lg:mt-16">
        <caption className="sr-only">Features of Self-Distribution and Label Services</caption>
        <thead>
          <tr className="align-bottom">
            <th scope="col" className="w-[44%] pb-5 sm:w-1/2"><span className="sr-only">Feature</span></th>
            <th scope="col" className="font-display pr-3 pb-5 text-xl leading-none sm:text-display-sm">Self-Distri&shy;bution</th>
            <th scope="col" className="font-display pb-5 text-xl leading-none text-ember sm:text-display-sm">Label Services</th>
          </tr>
        </thead>
        <tbody>
          {tiers.map((tier) => (
            <tr key={tier.feature} className="border-t border-line align-top">
              <th scope="row" className="py-5 pr-4 font-normal sm:text-lg">{tier.feature}</th>
              <td className="py-5 pr-3"><Value value={tier.self} /></td>
              <td className="py-5"><Value value={tier.label} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-10 flex flex-wrap gap-3 sm:justify-end">
        <Action href="/distribution" variant="outline">Start self-distributing</Action>
        <Action href="/artists#apply">Apply for Label Services</Action>
      </div>
    </section>
  );
}
