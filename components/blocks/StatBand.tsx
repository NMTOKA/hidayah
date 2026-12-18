import { Container, Section } from "@/components/ui/Container";

export type Stat = { value: string; label: string };

/**
 * The trust band under the hero. Carries either verified figures or
 * process commitments — never invented numbers. On a disability care site a
 * statistic a partner can check and find thin costs more than it earns.
 */
export function StatBand({ stats, heading }: { stats: Stat[]; heading?: string }) {
  return (
    <Section tone="tint" labelledBy="stats-heading" className="py-14 sm:py-16">
      <Container width="wide">
        <h2 id="stats-heading" className="sr-only">
          {heading ?? "Our commitments at a glance"}
        </h2>
        <dl className="m-0 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => (
            /* flex-col is what makes the order swap below work: the
               value reads first on screen, while the markup keeps the
               term before its description for a screen reader. */
            <div key={s.label} className="flex flex-col border-t-2 border-gold-400 pt-4">
              <dt className="order-2 mt-2 text-sm text-ink-600">{s.label}</dt>
              <dd className="order-1 m-0 font-heading text-2xl font-semibold text-navy-800">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
