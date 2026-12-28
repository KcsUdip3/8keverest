/**
 * shared/section-label.tsx
 *
 * Small eyebrow label with a horizontal rule, used before every section heading.
 * Accepts a text string and optional dark mode flag.
 */

interface SectionLabelProps {
  text: string;
  dark?: boolean;
  center?: boolean;
}

export function SectionLabel({ text, dark = false, center = false }: SectionLabelProps) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-sm font-mono mb-6 ${
        center ? "justify-center" : ""
      } ${dark ? "text-white/40" : "text-muted-foreground"}`}
    >
      <span className={`w-8 h-px ${dark ? "bg-white/20" : "bg-foreground/30"}`} />
      {text}
      {center && <span className={`w-8 h-px ${dark ? "bg-white/20" : "bg-foreground/30"}`} />}
    </span>
  );
}
