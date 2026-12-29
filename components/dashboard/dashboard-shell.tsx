"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import { BarChart3, Bell, CircleDollarSign, HelpCircle, Home, Menu, Music2, Search, Settings, Users, X } from "lucide-react";
import { Action } from "@/components/shared/action";

const navigation = [
  { label: "Overview", href: "/dashboard", icon: Home },
  { label: "Music", href: "/dashboard/music", icon: Music2 },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "Royalties", href: "/dashboard/royalties", icon: CircleDollarSign },
  { label: "Audience", href: "/dashboard/audience", icon: Users },
];

const secondary = [
  { label: "Help center", href: "/dashboard/help", icon: HelpCircle },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileNav, setMobileNav] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const closeNav = () => {
    setMobileNav(false);
    menuButton.current?.focus();
  };

  useEffect(() => setMobileNav(false), [pathname]);

  useEffect(() => {
    if (!mobileNav) return;
    closeButton.current?.focus();
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeNav();
    };
    const onResize = () => desktop.matches && setMobileNav(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [mobileNav]);

  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = String(new FormData(event.currentTarget).get("q") ?? "").trim();
    router.push(query ? `/dashboard/music?q=${encodeURIComponent(query)}` : "/dashboard/music");
  };

  const navLink = (item: (typeof navigation)[number]) => {
    const active = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => setMobileNav(false)}
        aria-current={active ? "page" : undefined}
        className={`flex min-h-12 items-center gap-3 border-l-2 px-4 transition-colors ${active ? "border-ember bg-surface-raised text-bone" : "border-transparent text-bone-soft hover:text-bone"}`}
      >
        <item.icon aria-hidden="true" className={`size-5 ${active ? "text-ember" : ""}`} />
        {item.label}
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-ground text-bone">
      <a href="#dashboard-main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ember focus:px-4 focus:py-3 focus:text-ink">
        Skip to content
      </a>
      {/* `invisible` also takes the closed drawer out of the tab order. */}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col overflow-y-auto border-r border-line bg-surface p-5 duration-300 lg:visible lg:translate-x-0 ${mobileNav ? "visible translate-x-0 transition-[translate]" : "transition-[translate,visibility] invisible -translate-x-full"}`}>
        <div className="flex items-center justify-between">
          <Link href="/" className="flex min-h-11 items-center gap-3 px-1 font-semibold">
            <Image src="/8k-everest-mark.png" alt="" width={40} height={40} className="size-10 rounded-full bg-white" />
            8K Everest
          </Link>
          <button ref={closeButton} type="button" aria-label="Close navigation" onClick={closeNav} className="flex size-11 items-center justify-center lg:hidden">
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <Action href="/dashboard/releases/new" className="mt-8">Create a release</Action>
        <nav aria-label="Dashboard" className="mt-8 flex flex-1 flex-col">
          {navigation.map(navLink)}
          <div className="mt-auto border-t border-line pt-4">{secondary.map(navLink)}</div>
        </nav>
        <div className="mt-4 border-t border-line px-1 pt-5">
          <b className="block truncate font-semibold">Annapurna Echo</b>
          <span className="block truncate text-sm text-bone-soft">artist@demo.com</span>
        </div>
      </aside>
      {mobileNav && <div aria-hidden="true" onClick={closeNav} className="fixed inset-0 z-40 bg-ground/80 lg:hidden" />}
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-20 items-center gap-4 border-b border-line bg-ground px-5 sm:px-8 lg:px-10">
          <button ref={menuButton} type="button" aria-label="Open navigation" aria-expanded={mobileNav} onClick={() => setMobileNav(true)} className="-ml-2 flex size-11 items-center justify-center lg:hidden">
            <Menu aria-hidden="true" className="size-5" />
          </button>
          <form role="search" onSubmit={search} className="relative hidden max-w-sm flex-1 sm:block">
            <Search aria-hidden="true" className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-bone-soft" />
            <input type="search" name="q" aria-label="Search releases" placeholder="Search releases" className="control" style={{ paddingLeft: "2.75rem" }} />
          </form>
          <div className="ml-auto flex items-center gap-4">
            <span className="text-sm text-ember">Demo data</span>
            <span className="hidden text-sm text-bone-soft md:block">Artist plan</span>
            <button type="button" aria-label="Notifications" className="flex size-11 items-center justify-center rounded-sm border border-line-strong text-bone-soft transition-colors hover:border-bone hover:text-bone">
              <Bell aria-hidden="true" className="size-4" />
            </button>
          </div>
        </header>
        <main id="dashboard-main" tabIndex={-1} className="mx-auto max-w-[94rem] px-5 py-8 outline-none sm:px-8 lg:px-10 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
