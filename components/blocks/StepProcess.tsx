import { Container, Section } from "@/components/ui/Container";

export type Step = { title: string; body: string };

export function StepProcess({
  heading,
  intro,
  steps,
  tone = "jade-tint",
  id = "how-it-works",
}: {
  heading: string;
  intro?: string;
  steps: Step[];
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
        {/* An ordered list, so the sequence is conveyed structurally
            rather than only by the numerals being visible. */}
        <ol className="m-0 mt-10 grid list-none gap-8 p-0 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title}>
              <span
                aria-hidden="true"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-jade-700 font-heading text-xl font-semibold text-sand-50"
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
