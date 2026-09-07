import { Container, Section } from "@/components/ui/Container";

/**
 * Native <details>/<summary>. No JS, no ARIA to get wrong, works
 * before hydration and with JavaScript disabled entirely.
 */
export function FaqAccordion({
  heading,
  items,
  tone = "sand",
  id = "faq",
}: {
  heading: string;
  items: { q: string; a: string }[];
  tone?: "sand" | "jade-tint" | "gold-tint";
  id?: string;
}) {
  return (
    <Section tone={tone} labelledBy={`${id}-heading`}>
      <Container width="wide">
        <h2 id={`${id}-heading`} className="text-2xl sm:text-3xl">
          {heading}
        </h2>
        <div className="mt-8 max-w-3xl">
          {items.map((item) => (
            <details
              key={item.q}
              className="group border-b border-sand-200 py-2"
            >
              <summary className="flex min-h-[var(--tap-min)] cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-ink-900 marker:content-none">
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-jade-700 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="prose-measure mt-1 pb-4 text-ink-600">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}
