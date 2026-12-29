"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Action } from "@/components/shared/action";
import { navLinks, site } from "@/lib/site";

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu is open: lock scroll, close on Escape, keep focus in the header.
  useEffect(() => {
    if (!open) return;
    const header = headerRef.current;
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !header) return;
      const items = [...header.querySelectorAll<HTMLElement>("a, button")].filter(
        (item) => item.offsetParent !== null || item.getClientRects().length > 0,
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        open || solid ? "bg-ground" : "bg-transparent"
      }`}
    >
      <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-6">
        <Link href="/" onClick={close} className="flex min-h-11 items-center gap-3">
          <Image
            src="/8k-everest-mark.png"
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-full bg-white"
          />
          <span className="font-display text-2xl tracking-normal">{site.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center px-3.5 text-[0.9375rem] decoration-2 underline-offset-8 transition-colors duration-200 ${
                  active ? "text-bone underline decoration-ember" : "text-bone/85 hover:text-bone hover:underline"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className="inline-flex min-h-11 items-center px-3 text-[0.9375rem] hover:underline underline-offset-8">
            Artist login
          </Link>
          <Action href="/signup" className="min-h-11 px-5 py-2 text-[0.9375rem]">Get started</Action>
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="-mr-3 inline-flex min-h-11 items-center px-3 font-medium lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-var(--nav-h))] overflow-y-auto bg-ground lg:hidden"
      >
        <div className="wrap flex min-h-full flex-col justify-between gap-10 pt-6 pb-8">
          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  aria-current={active ? "page" : undefined}
                  className={`font-display py-1.5 text-[clamp(2.75rem,13vw,4.5rem)] leading-none ${active ? "text-ember" : ""}`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
          <div className="grid grid-cols-2 gap-3">
            <Action href="/login" variant="outline">Artist login</Action>
            <Action href="/signup">Get started</Action>
          </div>
        </div>
      </div>
    </header>
  );
}
