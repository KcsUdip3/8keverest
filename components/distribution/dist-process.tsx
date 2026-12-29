const steps = [
  {
    number: "01",
    title: "Upload your track",
    desc: "Drag and drop your audio file (WAV, FLAC, MP3) along with 3000×3000px cover art and full metadata.",
  },
  {
    number: "02",
    title: "Choose platforms",
    desc: "Select from 150+ streaming and download platforms worldwide, or target specific regions.",
  },
  {
    number: "03",
    title: "Set release date",
    desc: "Schedule your drop for the exact date and time. Pre-save campaign links are generated automatically.",
  },
  {
    number: "04",
    title: "Go live worldwide",
    desc: "Your music is delivered, processed, and live — ready to be heard by millions in 24–48 hours.",
  },
];

export function DistProcess() {
  return (
    <section className="bg-surface">
      <div className="wrap section">
        <h2 className="font-display text-display-lg">Four steps.</h2>
        <ol className="mt-12 lg:mt-20">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="grid gap-x-10 gap-y-3 border-t border-line-strong py-7 lg:grid-cols-12 lg:items-baseline lg:py-9"
            >
              <h3 className="font-display text-display-md lg:col-span-7">
                <span className="mr-4 text-ember">{index + 1}</span>
                {step.title}
              </h3>
              <p className="max-w-[34rem] text-lead text-bone-soft lg:col-span-5">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
