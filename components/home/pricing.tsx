"use client";

import { useState } from "react";
import { Action } from "@/components/shared/action";
import { site } from "@/lib/site";

const plans = [
  {
    name: "Self-service",
    description: "Affordable distribution for independent artists",
    price: { monthly: 0, annual: 0 },
    features: ["Unlimited releases", "Major streaming platforms", "Community support", "100% royalty retention"],
    cta: { label: "Start free", href: "/signup" },
  },
  {
    name: "Artist Services",
    description: "Tailored support for your music career",
    price: { monthly: 79, annual: 65 },
    features: [
      "Digital marketing strategy",
      "Monthly strategy calls",
      "Priority support",
      "Performance analytics",
      "Sync representation",
      "Custom reporting dashboard",
    ],
    cta: { label: "Start trial", href: "/signup" },
    highlight: true,
  },
  {
    name: "Label Services",
    description: "Comprehensive support for record labels",
    price: null,
    features: [
      "Multi-artist campaign management",
      "Dedicated account manager",
      "24/7 dedicated support",
      "Advanced sync licensing",
    ],
    cta: { label: "Contact sales", href: `mailto:${site.email}?subject=Label%20Services` },
  },
];

export function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="wrap section">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="font-display max-w-[14ch] text-display-lg">Start free. Add a team when you need one.</h2>
        <div role="group" aria-label="Billing period" className="inline-flex self-start border border-line-strong lg:self-end">
          {[
            { label: "Monthly", value: false },
            { label: "Annual", value: true },
          ].map((option) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={annual === option.value}
              onClick={() => setAnnual(option.value)}
              className={`min-h-12 px-6 font-medium transition-colors ${
                annual === option.value ? "bg-bone text-ink" : "text-bone hover:bg-surface-raised"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-14 grid gap-x-10 lg:mt-20 lg:grid-cols-3">
        {plans.map((plan) => (
          <div key={plan.name} className="flex flex-col border-t border-line-strong py-8">
            <h3 className="font-display text-display-sm">{plan.name}</h3>
            <p className="mt-1 text-bone-soft">{plan.description}</p>
            <p className="mt-8 flex min-h-[5.5rem] items-end gap-3">
              <span className="font-display text-display-lg">
                {plan.price ? `$${annual ? plan.price.annual : plan.price.monthly}` : "Custom"}
              </span>
              {plan.price && (
                <span className="pb-1.5 text-bone-soft">
                  per month{annual && plan.price.annual > 0 ? ", billed annually" : ""}
                </span>
              )}
            </p>
            <ul className="mt-8 mb-10 space-y-2.5 text-lg">
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <Action href={plan.cta.href} variant={plan.highlight ? "primary" : "outline"} className="mt-auto w-full sm:w-auto sm:self-start">
              {plan.cta.label}
            </Action>
          </div>
        ))}
      </div>
    </section>
  );
}
