import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "onDark";
type Size = "md" | "lg";

/* Every variant below is contrast-verified against its background.
   `secondary` is gold-400 fill with ink-900 label — 7.37:1 (AAA).
   Gold is never used as text on a light background (2.10:1). */
const variants: Record<Variant, string> = {
  primary:
    "bg-jade-700 text-sand-50 hover:bg-jade-900 border border-transparent",
  secondary:
    "bg-gold-400 text-ink-900 hover:bg-gold-600 border border-transparent",
  ghost:
    "bg-transparent text-jade-700 border border-jade-700 hover:bg-jade-100",
  onDark:
    "bg-sand-50 text-jade-900 hover:bg-jade-100 border border-transparent",
};

const sizes: Record<Size, string> = {
  // min-h honours --tap-min (48px): older hands, smaller screens
  md: "min-h-[var(--tap-min)] px-6 py-3 text-base",
  lg: "min-h-[3.5rem] px-8 py-4 text-lg",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-button " +
  "font-semibold no-underline transition-colors duration-150 " +
  "disabled:opacity-60 disabled:cursor-not-allowed";

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  );
}
