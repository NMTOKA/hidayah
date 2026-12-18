import { Container, Section } from "@/components/ui/Container";

export type Stat = { value: string; label: string };

/**
 * The trust band under the hero. Carries either verified figures or
 * process commitments — never invented numbers. On a disability care site a
 * statistic a partner can check and find thin costs more than it earns.
 */
export function StatBand({ stats, heading }: { stats: Stat[]; heading?: string }) {
  return (
    <Section tone="jade-dark" labelledBy="stats-heading" className="py-14 sm:py-16">
      <Container width="wide">
        <h2 id="stats-heading" className="sr-only">
          {heading ?? "Our commitments at a glance"}
        </h2>
        <dl className="m-0 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="order-2 text-sm text-jade-100">
                {s.label}
              </dt>
              <dd className="m-0 font-heading text-3xl font-semibold text-gold-400">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
