import { Action } from "./action";

interface CtaBannerProps {
  heading: string;
  subtext: string;
  primaryCtaText: string;
  primaryCtaHref: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}

/** Closing orange field. One per page, always last before the footer. */
export function CtaBanner({
  heading,
  subtext,
  primaryCtaText,
  primaryCtaHref,
  secondaryCtaText,
  secondaryCtaHref,
}: CtaBannerProps) {
  return (
    <section className="field-ember">
      <div className="wrap section-tight grid items-end gap-8 lg:grid-cols-12">
        <h2 className="font-display text-display-md lg:col-span-7">{heading}</h2>
        <div className="space-y-7 lg:col-span-4 lg:col-start-9">
          <p className="text-lead">{subtext}</p>
          <div className="flex flex-wrap gap-3">
            <Action href={primaryCtaHref} variant="ink">{primaryCtaText}</Action>
            {secondaryCtaText && secondaryCtaHref && (
              <Action href={secondaryCtaHref} variant="inkOutline">{secondaryCtaText}</Action>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
