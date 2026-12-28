"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useState } from "react";
import { BarChart3, Bell, ChevronDown, CircleDollarSign, HelpCircle, Home, Menu, Music2, Plus, Search, Settings, Users, X } from "lucide-react";

const navigation = [
  { label: "Overview", href: "/dashboard", icon: Home },
  { label: "Music", href: "/dashboard/music", icon: Music2 },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "Royalties", href: "/dashboard/royalties", icon: CircleDollarSign },
  { label: "Audience", href: "/dashboard/audience", icon: Users },
];

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [mobileNav, setMobileNav] = useState(false);
  const isActive = (href: string) => href === "/dashboard" ? pathname === href : pathname.startsWith(href);

  return (
    <main className="min-h-screen bg-[#090908] text-white">
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-[#0d0d0c] p-5 transition-transform lg:translate-x-0 ${mobileNav ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 px-2"><span className="relative size-9 overflow-hidden rounded-full bg-white"><Image src="/8k-everest-logo.jpeg" alt="8K Everest" fill className="object-cover" /></span><span className="text-lg tracking-tight">8K EVEREST</span></Link>
          <button onClick={() => setMobileNav(false)} className="p-2 text-white/50 lg:hidden"><X className="size-5" /></button>
        </div>
        <Link href="/dashboard/releases/new" onClick={() => setMobileNav(false)} className="mt-8 flex h-12 items-center justify-center gap-2 rounded-full bg-[#DD9B3F] text-sm font-medium text-black transition hover:bg-[#e8ae5e]"><Plus className="size-4" /> Create a release</Link>
        <nav className="mt-8 space-y-1">
          {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setMobileNav(false)} className={`flex h-12 items-center gap-3 rounded-xl px-4 text-sm transition ${isActive(item.href) ? "bg-white/[0.08] text-white" : "text-white/45 hover:bg-white/[0.04] hover:text-white"}`}><item.icon className={`size-5 ${isActive(item.href) ? "text-[#DD9B3F]" : ""}`} />{item.label}</Link>)}
        </nav>
        <div className="mt-auto space-y-1 border-t border-white/10 pt-5">
          <Link href="/dashboard/help" className={`flex h-11 items-center gap-3 px-4 text-sm hover:text-white ${pathname.startsWith("/dashboard/help") ? "text-[#DD9B3F]" : "text-white/40"}`}><HelpCircle className="size-5" /> Help center</Link>
          <Link href="/dashboard/settings" className={`flex h-11 items-center gap-3 px-4 text-sm hover:text-white ${pathname.startsWith("/dashboard/settings") ? "text-[#DD9B3F]" : "text-white/40"}`}><Settings className="size-5" /> Settings</Link>
          <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/[0.04] p-3"><span className="flex size-10 items-center justify-center rounded-full bg-[#DD9B3F] font-medium text-black">AE</span><span className="min-w-0 flex-1"><b className="block truncate text-sm font-medium">Annapurna Echo</b><span className="block truncate text-xs text-white/35">artist@demo.com</span></span><ChevronDown className="size-4 text-white/35" /></div>
        </div>
      </aside>
      {mobileNav && <button aria-label="Close navigation" onClick={() => setMobileNav(false)} className="fixed inset-0 z-40 bg-black/70 lg:hidden" />}
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-20 items-center gap-4 border-b border-white/10 bg-[#090908]/85 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <button onClick={() => setMobileNav(true)} className="p-2 text-white/70 lg:hidden"><Menu className="size-5" /></button>
          <div className="relative hidden max-w-sm flex-1 sm:block"><Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/30" /><input placeholder="Search releases, tracks…" className="h-11 w-full rounded-full border border-white/10 bg-white/[0.03] pl-11 pr-4 text-sm outline-none placeholder:text-white/25 focus:border-[#DD9B3F]/70" /></div>
          <div className="ml-auto flex items-center gap-3"><span className="hidden rounded-full border border-[#DD9B3F]/25 bg-[#DD9B3F]/10 px-3 py-1.5 text-xs text-[#DD9B3F] sm:block">Artist plan</span><button className="relative rounded-full border border-white/10 p-3 text-white/60 hover:text-white"><Bell className="size-4" /><span className="absolute right-2.5 top-2.5 size-1.5 rounded-full bg-[#DD9B3F]" /></button></div>
        </header>
        <div className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">{children}</div>
      </div>
    </main>
  );
}
