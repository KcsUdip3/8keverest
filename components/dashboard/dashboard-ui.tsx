import { ReactNode } from "react";

export function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm text-bone-soft">{eyebrow}</p>
        <h1 className="mt-2 font-display text-display-sm">{title}</h1>
        <p className="mt-3 max-w-2xl text-bone-soft">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-sm border border-line bg-surface ${className}`}>{children}</section>;
}

export function StatCard({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <Card className="p-5">
      <p className="text-sm text-bone-soft">{label}</p>
      <strong className="mt-4 block text-4xl font-semibold tracking-tight tabular-nums">{value}</strong>
      <span className="mt-2 block text-sm text-ember">{note}</span>
    </Card>
  );
}

/** Simple bar chart for the demo figures; the label carries the summary for screen readers. */
export function BarChart({ values, label, className = "" }: { values: number[]; label: string; className?: string }) {
  const max = Math.max(...values);
  return (
    <div role="img" aria-label={label} className={`flex items-end gap-1 sm:gap-1.5 ${className}`}>
      {values.map((value, index) => (
        <span key={index} className="flex-1 bg-ember" style={{ height: `${(value / max) * 100}%` }} />
      ))}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const done = status === "Live" || status === "Paid";
  return (
    <span className={`w-fit rounded-sm border px-2.5 py-1 text-sm ${done ? "border-emerald-300/40 text-emerald-300" : "border-ember/50 text-ember"}`}>
      {status}
    </span>
  );
}
