import Link from "next/link";

const steps = [
  {
    title: "Upload your music",
    text: "Upload your tracks, artwork, and metadata through our easy-to-use dashboard.",
  },
  {
    title: "Choose your release date",
    text: "Set your release date and select the platforms you want to distribute to. We handle the technical requirements.",
  },
  {
    title: "Go live worldwide",
    text: "Your music goes live on all selected platforms. Track performance and collect royalties through your dashboard.",
  },
];

export function Steps() {
  return (
    <section className="field-ember">
      <div className="wrap section">
        <h2 className="font-display text-display-lg">
          {["Upload it.", "Date it.", "Release it."].map((line) => (
            <span key={line} className="block sm:inline-block">{line}&nbsp;</span>
          ))}
        </h2>
        <ol className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-3 lg:mt-24">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-ink pt-5">
              <h3 className="font-display text-display-sm">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-3 max-w-[26rem] text-lg leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/how-it-works" className="mt-10 inline-flex min-h-11 items-center underline underline-offset-[0.35em] hover:decoration-2">
          The full release process
        </Link>
      </div>
    </section>
  );
}
