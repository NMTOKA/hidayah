import Link from "next/link";
import { Container, Section } from "@/components/ui/Container";

export type ServiceCard = {
  title: string;
  href: string;
  description: string;
  audience?: string;
};

export function ServiceGrid({
  heading,
  intro,
  cards,
  tone = "sand",
  id = "services",
}: {
  heading: string;
  intro?: string;
  cards: ServiceCard[];
  tone?: "sand" | "jade-tint" | "gold-tint";
  id?: string;
}) {
  return (
    <Section tone={tone} labelledBy={`${id}-heading`}>
      <Container width="wide">
        <h2 id={`${id}-heading`} className="text-2xl sm:text-3xl">
          {heading}
        </h2>
        {intro && (
          <p className="prose-measure mt-4 text-lg text-ink-600">
            {intro}
          </p>
        )}
        <ul className="m-0 mt-10 grid list-none gap-6 p-0 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <li key={card.href}>
              {/* Whole card is one link: a single tab stop, a large
                  target, and one clear announcement to a screen reader. */}
              <Link
                href={card.href}
                className="group flex h-full flex-col rounded-card border border-sand-200 bg-sand-50 p-6 no-underline shadow-card transition-colors hover:border-jade-500"
              >
                {card.audience && (
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-800">
                    {card.audience}
                  </span>
                )}
                <h3 className="mt-2 text-xl group-hover:underline">
                  {card.title}
                </h3>
                <p className="mt-3 mb-0 text-ink-600">{card.description}</p>
                <span
                  aria-hidden="true"
                  className="mt-5 font-semibold text-jade-700"
                >
                  Learn more →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
