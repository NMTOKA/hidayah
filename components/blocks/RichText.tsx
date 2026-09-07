import { Container, Section } from "@/components/ui/Container";

export function RichText({
  heading,
  paragraphs,
  tone = "sand",
  id = "content",
}: {
  heading?: string;
  paragraphs: string[];
  tone?: "sand" | "jade-tint" | "gold-tint";
  id?: string;
}) {
  return (
    <Section tone={tone} labelledBy={heading ? `${id}-heading` : undefined}>
      <Container width="wide">
        {heading && (
          <h2 id={`${id}-heading`} className="text-2xl sm:text-3xl">
            {heading}
          </h2>
        )}
        <div className="prose-measure mt-6 space-y-5 text-lg text-ink-600">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Container>
    </Section>
  );
}
