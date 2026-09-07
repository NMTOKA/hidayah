/**
 * The Guiding Star — two interlaced squares (khatam construction).
 * Reads as compass rose, star, and gathered hands.
 *
 * `tone="brand"`  jade + gold, for light backgrounds
 * `tone="reversed"` sand + gold, for jade-900 backgrounds
 * `tone="mono"`   inherits currentColor
 */
export function LogoMark({
  className = "",
  tone = "brand",
}: {
  className?: string;
  tone?: "brand" | "reversed" | "mono";
}) {
  const stroke =
    tone === "brand"
      ? { a: "var(--color-jade-700)", b: "var(--color-gold-400)" }
      : tone === "reversed"
        ? { a: "var(--color-sand-50)", b: "var(--color-gold-400)" }
        : { a: "currentColor", b: "currentColor" };

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <g fill="none" strokeWidth={7} strokeLinejoin="round">
        <rect x="20" y="20" width="60" height="60" rx="8" stroke={stroke.a} />
        <rect
          x="20"
          y="20"
          width="60"
          height="60"
          rx="8"
          stroke={stroke.b}
          transform="rotate(45 50 50)"
        />
      </g>
    </svg>
  );
}

export function Logo({
  tone = "brand",
  className = "",
}: {
  tone?: "brand" | "reversed";
  className?: string;
}) {
  const reversed = tone === "reversed";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark tone={tone} className="h-12 w-12 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className="font-heading text-[1.6rem] font-semibold tracking-tight"
          style={{ color: reversed ? "var(--color-sand-50)" : "var(--color-jade-700)" }}
        >
          Hidayah
        </span>
        <span
          className="mt-1 whitespace-nowrap text-[0.7rem] font-medium uppercase tracking-[0.18em]"
          style={{ color: reversed ? "var(--color-jade-100)" : "var(--color-ink-600)" }}
        >
          Health Care Australia
        </span>
      </span>
    </span>
  );
}
