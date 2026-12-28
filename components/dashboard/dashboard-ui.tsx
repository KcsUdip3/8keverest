import { ReactNode } from "react";

export function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DD9B3F]">{eyebrow}</p><h1 className="mt-2 font-display text-5xl tracking-tight sm:text-6xl">{title}</h1><p className="mt-3 max-w-2xl text-white/40">{description}</p></div>{action}</div>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-white/10 bg-white/[0.025] ${className}`}>{children}</section>;
}

export function StatCard({ label, value, note }: { label: string; value: string; note: string }) {
  return <Card className="p-5"><p className="text-sm text-white/40">{label}</p><strong className="mt-5 block text-3xl font-normal">{value}</strong><span className="mt-2 block text-xs text-[#DD9B3F]">{note}</span></Card>;
}
