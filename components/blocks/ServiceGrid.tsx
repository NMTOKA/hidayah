import Link from "next/link";
import { Container, Section, Eyebrow } from "@/components/ui/Container";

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
  tone?: "sand" | "tint" | "warm";
  id?: string;
}) {
  return (
    <Section tone={tone} labelledBy={`${id}-heading`}>
      <Container width="wide">
        <h2 id={`${id}-heading`} className="text-2xl sm:text-3xl">
          {heading}
        </h2>
        {intro && (
          <p className="prose-measure mt-4 text-lg text-ink-600">{intro}</p>
        )}
        {/* Pick the column count the cards actually fill. Four cards
            in a three-wide grid strand one on a row of its own, which
            reads as a missing card rather than a deliberate layout. */}
        <ul
          className={`m-0 mt-12 grid list-none gap-5 p-0 md:grid-cols-2 ${
            cards.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2"
          }`}
        >
          {cards.map((card) => (
            <li key={card.href} className="flex">
              {/* Whole card is one link: a single tab stop, a large
                  target, and one clear announcement to a screen reader. */}
              <Link
                href={card.href}
                className="group relative flex w-full flex-col overflow-hidden rounded-card border border-sand-200 bg-white p-7 no-underline shadow-card transition-[box-shadow,border-color,transform] duration-200 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:border-navy-300 hover:shadow-lift"
              >
                {/* A rail, not a border on every edge: it marks the
                    card's reading edge and gives the hover somewhere
                    to happen without the whole box lighting up. */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 bg-navy-700 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
                {card.audience && <Eyebrow className="text-xs">{card.audience}</Eyebrow>}
                <h3 className="mt-2 text-xl group-hover:underline">{card.title}</h3>
                <p className="mt-3 mb-0 text-ink-600">{card.description}</p>
                {/* mt-auto pins the affordance to the bottom edge, so it
                    sits on one line across the row however long the
                    descriptions run. */}
                <span className="mt-auto" aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="mt-6 inline-flex items-center gap-2 pt-1 font-semibold text-navy-700"
                >
                  Learn more
                  <span className="transition-transform duration-200 ease-[var(--ease-out-soft)] group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
