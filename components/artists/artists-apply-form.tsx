"use client";

import { useState } from "react";
import { actionClass } from "@/components/shared/action";
import { site } from "@/lib/site";

const serviceTypes = [
  { value: "Self-Distributed", label: "Self-Distribution (100% Royalties)" },
  { value: "Label Services", label: "Label Services (A&R, Marketing & Pitching)" },
  { value: "Sync Licensing", label: "Sync Licensing & Publishing" },
];

/**
 * There is no submission endpoint yet, so the form writes an email in the
 * visitor's own mail app instead of claiming that a message was received.
 */
export function ArtistsApplyForm() {
  const [mailto, setMailto] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const body = [
      `Artist or band name: ${field("artistName")}`,
      `Email: ${field("email")}`,
      `Interested in: ${field("serviceType")}`,
      `Music link: ${field("demoLink") || "Not provided"}`,
    ].join("\r\n");
    const href = `mailto:${site.email}?subject=${encodeURIComponent(`Roster application: ${field("artistName")}`)}&body=${encodeURIComponent(body)}`;
    setMailto(href);
    window.location.href = href;
  }

  return (
    <section id="apply" className="wrap section grid scroll-mt-20 gap-x-10 gap-y-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="font-display text-display-md">Join the 8K Everest Roster</h2>
        <p className="mt-5 max-w-[32rem] text-lead text-bone-soft">
          Submit your profile or unreleased demo to be considered for our Label Services program or start self-distributing
          immediately.
        </p>
        <p className="mt-8">
          Prefer to write directly?{" "}
          <a href={`mailto:${site.email}`} className="link inline-flex min-h-11 items-center">{site.email}</a>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-6 lg:col-span-6 lg:col-start-7">
        <div>
          <label htmlFor="artistName" className="mb-2 block font-medium">Artist or band name</label>
          <input id="artistName" name="artistName" required autoComplete="organization" className="control" />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block font-medium">Email address</label>
          <input id="email" name="email" type="email" required autoComplete="email" className="control" />
        </div>
        <div>
          <label htmlFor="serviceType" className="mb-2 block font-medium">Service you are interested in</label>
          <select id="serviceType" name="serviceType" defaultValue="Self-Distributed" className="control">
            {serviceTypes.map((type) => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="demoLink" className="mb-2 block font-medium">Link to your music (optional)</label>
          <input id="demoLink" name="demoLink" type="url" inputMode="url" aria-describedby="demoLink-hint" className="control" />
          <p id="demoLink-hint" className="mt-2 text-bone-soft">
            A Spotify artist page or private SoundCloud link, starting with https://
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="submit" className={actionClass("primary")}>Write application email</button>
          <p className="text-bone-soft">Opens your email app with these details filled in.</p>
        </div>
        <p role="status" className={mailto ? "border-l-2 border-ember pl-4" : "sr-only"}>
          {mailto && (
            <>
              Your email is ready. Press send in your email app to apply. If nothing opened,{" "}
              <a href={mailto} className="link">open it again</a> or write to {site.email}.
            </>
          )}
        </p>
      </form>
    </section>
  );
}
