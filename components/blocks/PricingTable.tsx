import { Container, Section } from "@/components/ui/Container";

/**
 * Pricing transparency is the clearest gap in the market — no major
 * competitor publishes it. Support at Home price caps were due on 1 July
 * 2026 but were deferred in May 2026 with no new date, so providers still
 * set their own prices; check the current position before publishing any.
 */
export function PricingTable({
  heading,
  intro,
  columns,
  rows,
  note,
  tone = "sand",
  id = "pricing",
}: {
  heading: string;
  intro?: string;
  columns: string[];
  rows: string[][];
  note?: string;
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
          <p className="prose-measure mt-4 text-lg text-ink-600">{intro}</p>
        )}
        {/* Wide tables scroll inside their own container so the page
            body never scrolls sideways. */}
        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse text-left [font-variant-numeric:tabular-nums]">
            <thead>
              <tr>
                {columns.map((c) => (
                  <th
                    key={c}
                    scope="col"
                    className="border-b-2 border-jade-700 px-4 py-3 text-sm font-bold uppercase tracking-wider text-ink-900"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      className={`border-b border-sand-200 px-4 py-3 ${
                        i === 0 ? "font-semibold text-ink-900" : "text-ink-600"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {note && <p className="prose-measure mt-5 text-sm text-ink-600">{note}</p>}
      </Container>
    </Section>
  );
}
