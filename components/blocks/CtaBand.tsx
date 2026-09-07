import { Container, Section } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function CtaBand({
  heading,
  body,
  primaryHref = "/contact",
  primaryLabel = "Book a free consultation",
}: {
  heading: string;
  body?: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <Section tone="jade-dark" labelledBy="cta-heading">
      <Container width="wide">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2
              id="cta-heading"
              className="text-2xl text-sand-50 sm:text-3xl"
            >
              {heading}
            </h2>
            {body && (
              <p className="prose-measure mt-4 mb-0 text-lg text-jade-100">
                {body}
              </p>
            )}
          </div>
          {/* Dual CTA: one soft (book), one hard (phone). Copied from
              HCA — it is the single most effective pattern on their site. */}
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <ButtonLink href={primaryHref} variant="secondary" size="lg">
              {primaryLabel}
            </ButtonLink>
            <a
              href={site.phoneHref}
              className="inline-flex min-h-[3.5rem] items-center justify-center rounded-button border border-sand-50 px-8 py-4 text-lg font-semibold text-sand-50 no-underline hover:bg-white/10"
            >
              Call {site.phone}
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
}
