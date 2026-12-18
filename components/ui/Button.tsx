import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "onDark";
type Size = "md" | "lg";

/* Every variant below is contrast-verified against its background.
   `secondary` is gold-400 fill with ink-900 label — 7.76:1 (AAA), and
   it is the primary call to action on a navy ground. Gold is never
   used as text on a light background (1.98:1). */
const variants: Record<Variant, string> = {
  primary:
    "bg-navy-700 text-sand-50 border border-transparent " +
    "hover:bg-navy-900 hover:shadow-lift",
  secondary:
    "bg-gold-400 text-ink-900 border border-transparent " +
    "hover:bg-gold-400 hover:shadow-lift",
  ghost:
    "bg-transparent text-navy-700 border border-navy-700/35 " +
    "hover:border-navy-700 hover:bg-navy-50",
  onDark:
    "bg-transparent text-sand-50 border border-sand-50/45 " +
    "hover:border-sand-50 hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  // min-h honours --tap-min (48px): older hands, smaller screens
  md: "min-h-[var(--tap-min)] px-6 py-3 text-base",
  lg: "min-h-[3.5rem] px-8 py-4 text-lg",
};

/* The lift on hover is 1px. Enough to register as a response, small
   enough not to shift what the user is reading. prefers-reduced-motion
   zeroes the transition globally in tokens.css. */
const base =
  "inline-flex items-center justify-center gap-2 rounded-button " +
  "font-semibold no-underline " +
  "transition-[background-color,border-color,box-shadow,transform] " +
  "duration-200 ease-[var(--ease-out-soft)] hover:-translate-y-px " +
  "disabled:opacity-60 disabled:cursor-not-allowed " +
  "disabled:hover:translate-y-0 disabled:hover:shadow-none";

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
