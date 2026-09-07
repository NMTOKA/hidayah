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

export function Section({
  children,
  className = "",
  tone = "sand",
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  tone?: "sand" | "jade-tint" | "jade-dark" | "gold-tint";
  labelledBy?: string;
}) {
  const tones = {
    sand: "bg-sand-50",
    "jade-tint": "bg-jade-100",
    "jade-dark": "bg-jade-900",
    "gold-tint": "bg-gold-100",
  }[tone];
  return (
    <section aria-labelledby={labelledBy} className={`py-16 sm:py-24 ${tones} ${className}`}>
      {children}
    </section>
  );
}
