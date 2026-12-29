import { Action } from "@/components/shared/action";
import { PageHeading } from "@/components/dashboard/dashboard-ui";
import { MusicCatalog } from "@/components/dashboard/music-catalog";

export default async function MusicPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q : "";
  return (
    <>
      <PageHeading
        eyebrow="Your catalog"
        title="Music"
        description="Manage releases, delivery, metadata, and tracks from one place."
        action={<Action href="/dashboard/releases/new" className="w-fit">New release</Action>}
      />
      <MusicCatalog key={query} initialQuery={query} />
    </>
  );
}
