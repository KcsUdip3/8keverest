import Link from "next/link";
import { Album, ArrowRight, Globe2, Upload } from "lucide-react";
import { BarChart, Card, PageHeading, StatCard, StatusBadge } from "@/components/dashboard/dashboard-ui";

const releases = [["Himalayan Echoes", "Single", "92.8K", "Live"], ["Midnight in Kathmandu", "EP · 5 tracks", "61.4K", "Live"], ["Above the Clouds", "Single", "—", "Review"]];

export default function DashboardPage() {
  return <>
    <PageHeading eyebrow="Thursday, September 24" title="Good evening, Annapurna." description="Here’s how your music is moving today." action={<Link href="/dashboard/music/upload" className="flex h-12 w-fit items-center gap-2 rounded-sm border border-line px-5 text-sm hover:bg-bone hover:text-ink"><Upload className="size-4" /> Upload music</Link>} />
    <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Total streams" value="1.28M" note="↑ 18.4% this month" /><StatCard label="Listeners" value="86.4K" note="↑ 12.1% this month" /><StatCard label="Estimated royalties" value="$4,820" note="↑ 9.6% this month" /><StatCard label="Countries reached" value="74" note="6 new markets" /></div>
    <div className="mt-4 grid gap-4 xl:grid-cols-[1.5fr_.7fr]">
      <Card className="p-6"><div className="flex justify-between"><div><h2 className="text-lg font-semibold">Streams</h2><p className="text-sm text-bone-soft">Last 30 days</p></div><b className="text-2xl font-semibold">184,290</b></div><BarChart className="mt-8 h-56" label="Streams rose steadily over the last 30 days, to a total of 184,290." values={[34,42,38,55,48,62,58,72,66,78,71,86,82,96,88,100,94,112,105,128,118,139,126,150]} /></Card>
      <Card className="p-6"><div className="flex items-center gap-3"><Globe2 className="size-5 text-ember" /><h2 className="text-lg font-semibold">Top markets</h2></div><div className="mt-7 space-y-5">{[["Nepal","31%"],["India","24%"],["United States","18%"],["United Kingdom","9%"]].map(([name,value])=><div key={name}><div className="mb-2 flex justify-between text-sm"><span className="text-bone-soft">{name}</span><span>{value}</span></div><div className="h-1 rounded bg-line"><div className="h-full rounded bg-ember" style={{width:value}} /></div></div>)}</div></Card>
    </div>
    <Card className="mt-4 overflow-hidden"><div className="flex items-center justify-between border-b border-line p-6"><div><h2 className="text-lg font-semibold">Recent releases</h2><p className="text-sm text-bone-soft">Delivery and performance</p></div><Link href="/dashboard/music" className="flex min-h-11 items-center gap-2 text-sm text-bone-soft hover:text-bone">View all <ArrowRight className="size-4" /></Link></div>{releases.map(([title,type,streams,status])=><div key={title} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line p-4 last:border-0 sm:grid-cols-[auto_1fr_1fr_auto] sm:px-6"><span className="flex size-12 items-center justify-center rounded-sm bg-ember/15"><Album className="size-5 text-ember" /></span><div><b className="block text-sm font-medium">{title}</b><span className="text-sm text-bone-soft">{type}</span></div><span className="hidden text-sm text-bone-soft sm:block">{streams} streams</span><StatusBadge status={status} /></div>)}</Card>
  </>;
}
