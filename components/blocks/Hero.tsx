import { Container, Eyebrow } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

/**
 * The two sweeping arcs are the badge's own gesture — the figures
 * curving in to shelter the home between them — abstracted to a motif
 * that can sit behind type without competing with it.
 *
 * Decorative, so aria-hidden and no title. It is drawn at low opacity
 * on the dark ground: on top of navy-900 the brightest point of these
 * strokes stays under 1.6:1, far below anything that could be mistaken
 * for content, and the heading above it keeps its own 14:1.
 */
function ShelterMotif() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 600 400"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
    >
      <defs>
        {/* Each arc fades out at both ends rather than stopping, so
            nothing reads as a bar laid across the panel. */}
        <linearGradient id="hero-arc-a" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2A5E9B" stopOpacity="0" />
          <stop offset="45%" stopColor="#2A5E9B" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#9CB6D6" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="hero-arc-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3D744D" stopOpacity="0" />
          <stop offset="55%" stopColor="#3D744D" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#3D744D" stopOpacity="0" />
        </linearGradient>
        {/* The gold note has no edge of its own — it is a glow that
            reaches zero before it meets anything. */}
        <radialGradient id="hero-glow">
          <stop offset="0%" stopColor="#DDAA41" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#DDAA41" stopOpacity="0" />
        </radialGradient>
        {/* And the whole motif fades upward, so it never competes
            with the heading sitting over it. */}
        <linearGradient id="hero-veil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000" stopOpacity="0" />
          <stop offset="38%" stopColor="#000" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#000" stopOpacity="1" />
        </linearGradient>
        <mask id="hero-mask">
          <rect width="600" height="400" fill="url(#hero-veil)" />
        </mask>
      </defs>
      <circle cx="505" cy="150" r="190" fill="url(#hero-glow)" />
      <g mask="url(#hero-mask)">
        {/* The badge's gesture: the two figures curving in to shelter
            what sits between them. Dropped low and running off both
            edges, so it is a ground the type stands on. */}
        <path
          d="M-60 236 C 130 406, 430 416, 660 256"
          fill="none"
          stroke="url(#hero-arc-a)"
          strokeWidth="46"
          strokeLinecap="round"
        />
        <path
          d="M20 276 C 190 396, 420 391, 620 281"
          fill="none"
          stroke="url(#hero-arc-b)"
          strokeWidth="26"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function Hero({
  eyebrow,
  heading,
  body,
  primary,
  secondary,
}: {
  eyebrow?: string;
  heading: string;
  body: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900">
      <ShelterMotif />
      <Container width="wide" className="relative">
        <div className="max-w-3xl py-20 sm:py-28">
          {eyebrow && <Eyebrow onDark>{eyebrow}</Eyebrow>}
          <h1 className="mt-4 text-3xl text-sand-50 sm:text-4xl">{heading}</h1>
          <p className="prose-measure mt-6 text-lg text-navy-100">{body}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            {primary && (
              <ButtonLink href={primary.href} variant="secondary" size="lg">
                {primary.label}
              </ButtonLink>
            )}
            {secondary && (
              <ButtonLink href={secondary.href} variant="onDark" size="lg">
                {secondary.label}
              </ButtonLink>
            )}
          </div>
          <p className="mt-8 mb-0 text-navy-100">
            Prefer to write to us directly?{" "}
            <a
              href={site.emailHref}
              className="font-semibold break-all text-sand-50 decoration-sand-50/50"
            >
              Email {site.email}
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}
