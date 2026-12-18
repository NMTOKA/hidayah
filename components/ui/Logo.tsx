import Image from "next/image";

/**
 * The real Hidayah Care Australia badge, supplied by the business (Dec 2026).
 *
 * `public/brand/logo.png` is the full circular badge, masked to its own
 * circle so the artwork's square cream corners do not show as a block on a
 * coloured background. `public/brand/icon.png` is the emblem alone — two
 * figures around a home — cropped above the wordmark, for favicon sizes
 * where the badge lettering is illegible.
 *
 * Both are generated from the supplied 1024px artwork. If the artwork is
 * replaced, regenerate both rather than scaling one from the other.
 *
 * ⚠️ The badge carries the line "Aged Care & Disability Support". The site
 * is NDIS only as of Dec 2026, so the artwork contradicts the copy around
 * it. Tracked as a launch blocker in docs/ROADMAP.md Phase 4.
 *
 * The badge's own colours are the brand: navy #1F497B, green #3D744D,
 * gold #DDAA41, cream #F3EAD9.
 */
export function LogoMark({
  className = "",
  priority = false,
  variant = "emblem",
}: {
  className?: string;
  /** Set on the header instance — it is above the fold on every page. */
  priority?: boolean;
  /**
   * "emblem" — figures and home only. The default, and the only sane
   * choice under about 120px: the badge's wordmark is unreadable there
   * and renders as a smudge.
   * "badge" — the complete artwork, wordmark and motto included. Use it
   * only where it can be shown large.
   */
  variant?: "emblem" | "badge";
}) {
  const badge = variant === "badge";
  return (
    <Image
      src={badge ? "/brand/logo.png" : "/brand/icon.png"}
      alt=""
      width={badge ? 640 : 512}
      height={badge ? 640 : 512}
      priority={priority}
      aria-hidden="true"
      className={className}
    />
  );
}

export function Logo({
  tone = "brand",
  className = "",
  priority = false,
}: {
  tone?: "brand" | "reversed";
  className?: string;
  priority?: boolean;
}) {
  const reversed = tone === "reversed";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark priority={priority} className="h-11 w-11 shrink-0 sm:h-13 sm:w-13" />
      {/* The badge sets the wordmark in full, but it is unreadable below
          about 120px. The typeset version beside it carries the name at
          header size; the badge carries the identity. */}
      <span className="flex flex-col leading-none">
        <span
          className="font-heading text-[1.6rem] font-semibold tracking-tight"
          style={{ color: reversed ? "var(--color-sand-50)" : "#1F497B" }}
        >
          Hidayah
        </span>
        {/* The space matters: without it the two spans concatenate to
            "HidayahCare Australia" in the accessible name, which then
            fails WCAG 2.5.3 against any label that spells the name
            properly. */}{" "}
        <span
          className="mt-1 whitespace-nowrap text-[0.72rem] font-medium uppercase tracking-[0.26em]"
          style={{ color: reversed ? "var(--color-navy-100)" : "var(--color-ink-600)" }}
        >
          Care Australia
        </span>
      </span>
    </span>
  );
}
