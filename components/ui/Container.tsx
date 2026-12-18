import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
  width = "default",
}: {
  children: ReactNode;
  className?: string;
  width?: "default" | "narrow" | "wide";
}) {
  const w = {
    narrow: "max-w-3xl",
    default: "max-w-6xl",
    wide: "max-w-7xl",
  }[width];
  return <div className={`mx-auto w-full ${w} px-5 sm:px-8 ${className}`}>{children}</div>;
}

/* Tone names are semantic rather than colour names. The palette moved
   from jade to the badge's navy once; naming a tone after its current
   hue only guarantees the next move leaves lies behind in the content
   files. "tint" is the quiet brand wash, "warm" the gold one, "deep"
   the dark ground. */
export type Tone = "sand" | "tint" | "deep" | "warm";

export function Section({
  children,
  className = "",
  tone = "sand",
  labelledBy,
  rule = false,
}: {
  children: ReactNode;
  className?: string;
  tone?: Tone;
  labelledBy?: string;
  /** Hairline above the section. Use between two sections of the same
      tone, where the colour change alone cannot mark the seam. */
  rule?: boolean;
}) {
  const tones: Record<Tone, string> = {
    sand: "bg-sand-50",
    tint: "bg-navy-50",
    deep: "bg-navy-900",
    warm: "bg-gold-100",
  };
  return (
    <section
      aria-labelledby={labelledBy}
      className={`py-18 sm:py-26 ${tones[tone]} ${
        rule ? "border-t border-sand-200" : ""
      } ${className}`}
    >
      {children}
    </section>
  );
}

/**
 * The eyebrow above a section heading. Gold is the accent in the badge,
 * so it is the accent here — but gold-400 is 1.98:1 on a light ground
 * and must never be text there, while on navy-900 it reaches 7.09 and
 * is the right choice. This component picks the readable one for you.
 */
export function Eyebrow({
  children,
  onDark = false,
  className = "",
}: {
  children: ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`m-0 text-sm font-semibold uppercase tracking-[0.16em] ${
        onDark ? "text-gold-400" : "text-gold-800"
      } ${className}`}
    >
      {children}
    </p>
  );
}
