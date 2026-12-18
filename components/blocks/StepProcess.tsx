import { Container, Section } from "@/components/ui/Container";

export type Step = { title: string; body: string };

export function StepProcess({
  heading,
  intro,
  steps,
  tone = "tint",
  id = "how-it-works",
}: {
  heading: string;
  intro?: string;
  steps: Step[];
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
          <p className="prose-measure mt-4 text-lg text-ink-600">
            {intro}
          </p>
        )}
        {/* An ordered list, so the sequence is conveyed structurally
            rather than only by the numerals being visible. */}
        <ol className="m-0 mt-12 grid list-none gap-10 p-0 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              {/* A rule running from each marker to the next, so the
                  steps read as one path rather than four tiles. It
                  stops at the last step and is hidden wherever the
                  grid wraps, where a line would point at nothing. */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-16 top-7 hidden h-px w-[calc(100%-3.5rem)] bg-sand-200 lg:block"
                />
              )}
              <span
                aria-hidden="true"
                className="relative flex h-14 w-14 items-center justify-center rounded-pill bg-navy-900 font-heading text-xl font-semibold text-gold-400 ring-4 ring-navy-50"
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 mb-0 text-ink-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
