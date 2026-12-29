"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Action } from "@/components/shared/action";
import poster from "@/public/images/hero-poster.jpg";

/**
 * The poster is the picture people get first (and the only one with reduced
 * motion or data saver). The film loads over it once the page is idle.
 */
export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reduced || connection?.saveData) return;
    const load = () => setEnabled(true);
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, []);

  const toggle = () => {
    if (!enabled) {
      setEnabled(true);
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  };

  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={poster}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-[74%_50%]"
        />
        {enabled && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="absolute inset-0 size-full object-cover object-[74%_50%]"
          >
            <source src="/images/hero.mp4" type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--ground)_2%,transparent_62%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ground to-transparent" />
      </div>

      <div className="wrap pt-28 pb-8 lg:pb-12">
        <h1 className="title-in font-display text-display-xl">
          <span className="block">Music that </span>
          <span className="block">moves souls.</span>
        </h1>
        <div className="mt-8 flex flex-col gap-7 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[30rem] text-lead">
            Affordable music distribution and artist services from Kathmandu to 150+ platforms. You keep 100% of your
            royalties.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Action href="/signup">Release your music</Action>
            <Action href="/artists" variant="outline" className="bg-ground/60">Meet the artists</Action>
            <button
              type="button"
              onClick={toggle}
              className="link min-h-12 px-2 text-[0.9375rem]"
            >
              {playing ? "Pause film" : "Play film"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
