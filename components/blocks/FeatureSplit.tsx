import { Container, Section } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export function FeatureSplit({
  eyebrow,
  heading,
  body,
  points,
  cta,
  tone = "sand",
  id = "feature",
}: {
  eyebrow?: string;
  heading: string;
  body: string;
  points: string[];
  cta?: { href: string; label: string };
  tone?: "sand" | "gold-tint" | "jade-tint";
  id?: string;
}) {
  return (
    <Section tone={tone} labelledBy={`${id}-heading`}>
      <Container width="wide">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            {eyebrow && (
              <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-gold-800">
                {eyebrow}
              </p>
            )}
            <h2
              id={`${id}-heading`}
              className="mt-3 text-2xl sm:text-3xl"
            >
              {heading}
            </h2>
            <p className="mt-5 text-lg text-ink-600">{body}</p>
            {cta && (
              <div className="mt-8">
                <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
              </div>
            )}
          </div>
          <ul className="m-0 list-none space-y-4 p-0">
            {points.map((p) => (
              <li
                key={p}
                className="flex gap-3 rounded-card border border-sand-200 bg-sand-50 p-5"
              >
                {/* Decorative tick — meaning is carried by the list
                    structure, not by the glyph. */}
                <span
                  aria-hidden="true"
                  className="mt-0.5 font-semibold text-jade-700"
                >
                  ✓
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
