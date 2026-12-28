"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const artists = [
  {
    name: "Achurjya Borpatra",
    image: "/artist/achurjya_borpatra.jpg",
    label: "Self-Distributed",
    featured: true,
    genre: "Indie / Folk",
    origin: "Assam, India",
    description:
      "A distinctive voice from the Northeast, Achurjya blends folk storytelling with modern indie arrangements. His self-distributed journey with 8K Everest has taken his music to global audiences.",
  },
  {
    name: "Anxmus",
    image: "/artist/anxmus.jpg",
    label: "Label Services",
    featured: false,
    genre: "Electronic / Ambient",
    origin: "Nepal",
    description:
      "Anxmus crafts introspective electronic soundscapes that blur the line between emotion and sound design. Under 8K Everest's Label Services, he's found the infrastructure to release at scale.",
  },
  {
    name: "Brijesh Shrestha",
    image: "/artist/Brijesh-Shrestha-is-a-celebrated-Nepali-R-B-artist-known-for-his-soulful-voice-and-genre-blending-compositions-3-.jpg",
    label: "Label Services",
    featured: true,
    genre: "R&B / Soul",
    origin: "Kathmandu, Nepal",
    description:
      "A celebrated Nepali R&B artist known for his soulful voice and genre-blending compositions. Brijesh pushes the boundaries of South Asian contemporary music with 8K Everest's full backing.",
  },
  {
    name: "Santosh Sunar",
    image: "/artist/santosh sunar.jpeg",
    label: "Self-Distributed",
    featured: false,
    genre: "Pop / Fusion",
    origin: "Nepal",
    description:
      "Santosh Sunar fuses traditional rhythms with pop sensibilities, creating a sound uniquely his own. Through self-distribution with 8K Everest, he retains full creative and financial control.",
  },
  {
    name: "Sushant Khatri",
    image: "/artist/sushantkhatri.jpg",
    label: "Self-Distributed",
    featured: true,
    genre: "Hip-Hop / Urban",
    origin: "Kathmandu, Nepal",
    description:
      "Sushant Khatri is one of Nepal's rising forces in urban music, weaving sharp lyricism with hard-hitting production. His self-distributed catalog on 8K Everest spans 50+ countries.",
  },
];

export function ArtistsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeArtist, setActiveArtist] = useState<number | null>(null);
  const [hoveredArtist, setHoveredArtist] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const currentArtist = activeArtist !== null ? artists[activeArtist] : null;

  return (
    <section
      id="artists"
      ref={sectionRef}
      className="relative py-32 lg:py-40 overflow-hidden bg-black text-white"
    >
      {/* Subtle gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#DD9B3F]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#DD9B3F]/20 to-transparent" />
        <div
          className="absolute -top-48 -right-48 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(221,155,63,0.06) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-20">
          <span
            className={`inline-flex items-center gap-4 text-sm font-mono text-white/40 mb-8 transition-all duration-700 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="w-12 h-px bg-white/20" />
            Our artists
          </span>

          <div className="grid lg:grid-cols-2 gap-8 items-end">
            <h2
              className={`text-6xl md:text-7xl lg:text-[128px] font-display tracking-tight leading-[0.85] transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <span className="block">Voices</span>
              <span className="block text-white/30">that move</span>
              <span className="block text-white/10">the world.</span>
            </h2>
            <div
              className={`lg:pb-4 transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <p className="text-xl text-white/50 leading-relaxed max-w-md">
                From self-distributed independent artists to full label services partnerships — 8K Everest helps every kind of creator reach every corner of the world.
              </p>
              <div className="mt-8 flex gap-8">
                <div>
                  <span className="text-4xl font-display text-white">300+</span>
                  <span className="block text-sm text-white/40 mt-1">Artists worldwide</span>
                </div>
                <div>
                  <span className="text-4xl font-display text-white">50K+</span>
                  <span className="block text-sm text-white/40 mt-1">Songs distributed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Artist Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4 mb-16">
          {artists.map((artist, index) => (
            <button
              key={artist.name}
              type="button"
              onClick={() =>
                setActiveArtist(activeArtist === index ? null : index)
              }
              onMouseEnter={() => setHoveredArtist(index)}
              onMouseLeave={() => setHoveredArtist(null)}
              className={`relative group text-left overflow-hidden transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              } ${
                activeArtist === index
                  ? "ring-1 ring-[#DD9B3F]"
                  : "ring-1 ring-white/10 hover:ring-white/30"
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={artist.image}
                  alt={artist.name}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className={`object-cover object-top transition-transform duration-700 ${
                    hoveredArtist === index || activeArtist === index
                      ? "scale-110"
                      : "scale-100"
                  }`}
                />
                {/* Overlay gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-500 ${
                    activeArtist === index
                      ? "from-black via-black/40 to-transparent opacity-90"
                      : "from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80"
                  }`}
                />

                {/* Featured badge */}
                {artist.featured && (
                  <span className="absolute top-3 right-3 text-[10px] font-mono px-2 py-0.5 bg-[#DD9B3F] text-black tracking-wider">
                    FEATURED
                  </span>
                )}

                {/* Label badge */}
                <span
                  className={`absolute top-3 left-3 text-[10px] font-mono px-2 py-0.5 tracking-wider transition-colors ${
                    activeArtist === index
                      ? "bg-white text-black"
                      : "bg-white/10 text-white/60"
                  }`}
                >
                  {artist.label === "Label Services" ? "LABEL" : "INDIE"}
                </span>

                {/* Name always visible at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-display text-lg leading-tight text-white">
                    {artist.name}
                  </h3>
                  <span className="text-xs text-white/50 font-mono">
                    {artist.genre}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Expanded artist detail panel */}
        <div
          className={`overflow-hidden transition-all duration-700 ${
            activeArtist !== null
              ? "max-h-[600px] opacity-100"
              : "max-h-0 opacity-0"
          }`}
        >
          {currentArtist && (
            <div className="border border-white/10 bg-white/[0.03] p-8 lg:p-12 grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-xs font-mono text-[#DD9B3F] px-3 py-1 border border-[#DD9B3F]/30">
                    {currentArtist.label}
                  </span>
                  <span className="text-xs font-mono text-white/40">
                    {currentArtist.origin}
                  </span>
                </div>
                <h3 className="text-4xl lg:text-5xl font-display text-white mb-4">
                  {currentArtist.name}
                </h3>
                <p className="text-base text-white/60 leading-relaxed mb-8">
                  {currentArtist.description}
                </p>
                <div className="flex gap-6">
                  <div>
                    <span className="text-2xl font-display text-white">
                      {currentArtist.genre}
                    </span>
                    <span className="block text-xs text-white/40 font-mono mt-1">
                      Genre
                    </span>
                  </div>
                  <div className="w-px bg-white/10" />
                  <div>
                    <span className="text-2xl font-display text-white">
                      {currentArtist.label}
                    </span>
                    <span className="block text-xs text-white/40 font-mono mt-1">
                      Service type
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative h-[280px] lg:h-[340px] overflow-hidden rounded-sm">
                <Image
                  src={currentArtist.image}
                  alt={currentArtist.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/40" />
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-12 border-t border-white/10 transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div>
            <p className="text-white/50 text-sm max-w-sm">
              Join hundreds of artists who trust 8K Everest to distribute their music worldwide.
            </p>
          </div>
          <a
            href="#"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[#DD9B3F] text-black text-sm font-medium hover:bg-white transition-colors duration-300"
          >
            Start distributing
            <span className="group-hover:translate-x-1 transition-transform duration-300">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
