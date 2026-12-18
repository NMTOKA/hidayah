import { Container, Section, Eyebrow } from "@/components/ui/Container";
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
  tone?: "sand" | "warm" | "tint";
  id?: string;
}) {
  return (
    <Section tone={tone} labelledBy={`${id}-heading`}>
      <Container width="wide">
        <div className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <div>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h2 id={`${id}-heading`} className="mt-4 text-2xl sm:text-3xl">
              {heading}
            </h2>
            <p className="mt-5 text-lg text-ink-600">{body}</p>
            {cta && (
              <div className="mt-8">
                <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
              </div>
            )}
          </div>
          {/* One panel holding a ruled list, rather than a card per
              bullet. The points are parts of a single claim, and
              giving each its own box said they were separate things. */}
          <ul className="m-0 list-none divide-y divide-sand-200 rounded-panel border border-sand-200 bg-white p-2 shadow-card">
            {points.map((p) => (
              <li key={p} className="flex gap-4 px-5 py-5">
                {/* Decorative tick — meaning is carried by the list
                    structure, not by the glyph. */}
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-pill bg-navy-100 text-sm font-bold text-navy-700"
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
