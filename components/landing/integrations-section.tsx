"use client";

import { useEffect, useState, useRef } from "react";

// Music platform SVG logos
const logos: Record<string, React.ReactNode> = {
  Spotify: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  ),
  "Apple Music": (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M23.994 6.124a9.23 9.23 0 0 0-.24-2.19c-.317-1.31-1.048-2.31-2.17-3.043a5.022 5.022 0 0 0-1.631-.69c-.57-.144-1.147-.194-1.724-.213-.203-.01-1.16-.04-1.16-.04H7.103s-.956.03-1.16.04a6.19 6.19 0 0 0-1.724.214 4.99 4.99 0 0 0-1.63.69C1.32 1.724.59 2.72.27 4.03a9.22 9.22 0 0 0-.24 2.19C.01 6.438 0 6.79 0 7.205v9.509c0 .416.01.768.03 1.085.02.732.077 1.49.24 2.19.317 1.31 1.048 2.31 2.168 3.044.52.33 1.1.58 1.632.69.57.144 1.148.194 1.725.213.204.01 1.16.04 1.16.04h9.77s.958-.03 1.16-.04c.578-.02 1.155-.07 1.726-.214.532-.11 1.111-.36 1.631-.69 1.122-.733 1.853-1.734 2.17-3.043.163-.7.22-1.458.24-2.19.02-.317.03-.67.03-1.085V7.205c0-.416-.01-.768-.03-1.081zm-6.692 7.701l-4.552 3.012-4.552-3.012V7.082l4.552 3.012 4.552-3.012v6.743z"/>
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
    </svg>
  ),
  TikTok: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  ),
  "Amazon Music": (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.7-3.182v.685zm3.186 7.705c-.209.189-.512.201-.748.074-1.052-.872-1.238-1.276-1.814-2.106-1.734 1.767-2.962 2.297-5.209 2.297-2.66 0-4.731-1.641-4.731-4.925 0-2.565 1.391-4.309 3.37-5.164 1.715-.754 4.11-.891 5.942-1.099v-.41c0-.753.06-1.642-.384-2.294-.385-.579-1.124-.82-1.775-.82-1.205 0-2.277.618-2.54 1.897-.054.285-.261.567-.547.582l-3.065-.332c-.259-.058-.548-.266-.472-.66C5.97.747 8.778 0 11.275 0c1.276 0 2.944.339 3.95 1.306C16.47 2.522 16.4 4.18 16.4 5.989v5.416c0 1.629.677 2.345 1.313 3.224.224.315.273.693-.014.926l-2.555 2.24zm3.906 3.547c-1.948 1.564-4.777 2.389-7.2 2.389-3.406 0-6.472-1.258-8.792-3.354-.182-.164-.019-.389.199-.261 2.501 1.457 5.59 2.333 8.782 2.333 2.154 0 4.523-.447 6.704-1.372.329-.141.604.217.307.265zm.882-1.004c-.25-.32-1.651-.151-2.281-.076-.191.023-.221-.144-.049-.264.315-.211.835-.301 1.311-.36.491-.067 1.551.162 1.695.48.143.325-.367.77-.703.748-.229-.015-.462-.095-.571-.283-.109-.191.102-.295.598-.245z"/>
    </svg>
  ),
  Deezer: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M18.944 16.318h4.112v2.206h-4.112zM18.944 12.753h4.112v2.205h-4.112zM18.944 9.188h4.112v2.204h-4.112zM.944 19.883h4.112v2.205H.944zM18.944 19.883h4.112v2.205h-4.112zM12.916 19.883h4.112v2.205h-4.112zM6.888 19.883H11v2.205H6.888zM12.916 16.318h4.112v2.206h-4.112zM6.888 16.318H11v2.206H6.888zM12.916 12.753h4.112v2.205h-4.112z"/>
    </svg>
  ),
  "Facebook Music": (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  SoundCloud: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M11.56 8.87V17h8.76c1.21-.01 2.19-.99 2.19-2.21 0-1.21-.98-2.19-2.18-2.19-.26 0-.51.04-.75.12C19.16 9.86 17.06 8 14.52 8c-1.18 0-2.26.44-3.08 1.17l.12-.3zM0 15.24C0 16.76 1.25 18 2.79 18c1.54 0 2.79-1.25 2.79-2.79v-4.53c0-.96-.78-1.75-1.75-1.75-.97 0-1.75.78-1.75 1.75v.01C.9 10.61.08 11.52 0 12.65v2.59z" />
    </svg>
  ),
  Tidal: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M12.012 3.992L8.008 7.996 4.004 3.992 0 7.996l4.004 4.004L8.008 7.996l4.004 4.004 4.004-4.004L19.992 11.992l4.004-4.004-4.004-4.004-3.98 3.98zM8.008 12.004L4.004 16.008 0 12.004l4.004-4.004zM19.992 12.004l-4.004 4.004-4.004-4.004 4.004-4.004z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  ),
  Pandora: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M0 0v24h8.291c4.691 0 7.731-2.346 7.731-7.209C16.022 11.697 12.8 9 8.291 9H5.86V0H0zm5.86 13.26h2.25c1.787 0 2.794 1.049 2.794 3.531 0 2.48-.962 3.572-2.794 3.572H5.86V13.26zM19.856 6.876c-2.288 0-4.151 1.863-4.151 4.151v12.966H24V11.029c0-2.288-1.863-4.153-4.144-4.153" />
    </svg>
  ),
  "Wynk Music": (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm3.6 16.8l-4.8-3V7.2l4.8 3v6.6z"/>
    </svg>
  ),
};

const platforms = [
  { name: "Spotify", category: "Streaming" },
  { name: "Apple Music", category: "Streaming" },
  { name: "YouTube", category: "Video" },
  { name: "TikTok", category: "Social" },
  { name: "Amazon Music", category: "Streaming" },
  { name: "Deezer", category: "Streaming" },
  { name: "Facebook Music", category: "Social" },
  { name: "SoundCloud", category: "Streaming" },
  { name: "Tidal", category: "HiFi" },
  { name: "Instagram", category: "Social" },
  { name: "Pandora", category: "Radio" },
  { name: "Wynk Music", category: "South Asia" },
];

export function IntegrationsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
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

  return (
    <section id="integrations" ref={sectionRef} className="relative overflow-hidden">

      {/* Header — centered vertically on the image */}
      <div className="relative z-10 pt-32 lg:pt-40 text-center">
        <span className={`inline-flex items-center gap-4 text-sm font-mono text-muted-foreground mb-8 transition-all duration-700 justify-center ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}>
          <span className="w-12 h-px bg-foreground/20" />
          150+ streaming platforms
          <span className="w-12 h-px bg-foreground/20" />
        </span>

        <h2 className={`text-6xl md:text-7xl lg:text-[128px] font-display tracking-tight leading-[0.9] transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          Reach
          <br />
          <span className="text-muted-foreground">everywhere.</span>
        </h2>

        <p className={`mt-8 text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto transition-all duration-1000 delay-100 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}>
          Your music will be available on every major streaming platform and digital store worldwide. 130+ more platforms are ready for your next release.
        </p>
      </div>

      {/* Full-width image */}
      <div className={`relative left-1/2 -translate-x-1/2 w-screen aspect-[16/9] min-h-[360px] max-h-[760px] -mt-10 overflow-hidden transition-all duration-1000 delay-200 lg:-mt-16 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}>
        <img
          src="/images/reacheverywhere.jpeg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-transparent to-background" />
      </div>

      {/* Platform grid */}
      <div className="relative z-10 -mt-10 lg:-mt-28 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-16">
          {platforms.map((platform, index) => (
            <div
              key={platform.name}
              className={`group relative overflow-hidden p-6 lg:p-8 border transition-all duration-500 cursor-default ${
                hoveredIndex === index
                  ? "border-foreground bg-foreground/[0.04] scale-[1.02]"
                  : "border-foreground/10 hover:border-foreground/30"
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{
                transitionDelay: `${index * 30 + 300}ms`,
              }}
              onMouseEnter={(e) => {
                setHoveredIndex(index);
                const rect = e.currentTarget.getBoundingClientRect();
                setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
              }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
              }}
              onMouseLeave={() => {
                setHoveredIndex(null);
                setMousePos(null);
              }}
            >
              {/* Cursor-following halo */}
              {hoveredIndex === index && mousePos && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0"
                  style={{
                    background: `radial-gradient(200px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.1) 0%, transparent 70%)`,
                  }}
                />
              )}
              {/* Category tag */}
              <span className={`absolute top-3 right-3 text-[10px] font-mono px-2 py-0.5 transition-colors ${
                hoveredIndex === index
                  ? "bg-foreground text-background"
                  : "bg-foreground/10 text-muted-foreground"
              }`}>
                {platform.category}
              </span>

              {/* Logo */}
              <div className={`w-10 h-10 mb-6 flex items-center justify-center transition-colors ${
                hoveredIndex === index ? "text-white" : "text-foreground/60"
              }`}>
                {logos[platform.name]}
              </div>

              <span className="font-medium block">{platform.name}</span>

              {/* Animated underline */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-foreground/20 overflow-hidden">
                <div className={`h-full bg-foreground transition-all duration-500 ${
                  hoveredIndex === index ? "w-full" : "w-0"
                }`} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom stats row */}
        <div className={`flex flex-wrap items-center justify-between gap-8 pt-12 border-t border-foreground/10 transition-all duration-1000 delay-500 pb-32 lg:pb-40 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}>
          <div className="flex flex-wrap gap-12">
            {[
              { value: "150+", label: "Platforms worldwide" },
              { value: "24–48H", label: "Average release time" },
              { value: "100%", label: "Royalty retention" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-3">
                <span className="text-3xl font-display">{stat.value}</span>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>

          <a href="#" className="group inline-flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors">
            View all platforms
            <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
