import Link from "next/link";

const row1 = [
  "Spotify", "Apple Music", "YouTube Music", "Amazon Music",
  "TikTok", "Deezer", "Tidal", "SoundCloud",
];

const row2 = [
  "Pandora", "iHeartRadio", "Shazam", "Facebook Music",
  "Instagram", "Napster", "Wynk Music", "Anghami",
];

/** The store names set as one running paragraph. */
export function DistPlatforms() {
  const stores = [...row1, ...row2];

  return (
    <section className="wrap section">
      <h2 className="text-lead text-bone-soft">Your release reaches</h2>
      <p className="font-display mt-4 text-display-md text-balance">
        {stores.join(", ")}{" "}
        <Link href="/platforms" className="text-ember underline decoration-2 underline-offset-[0.12em] hover:text-ember-bright">
          and more
        </Link>
        .
      </p>
    </section>
  );
}
