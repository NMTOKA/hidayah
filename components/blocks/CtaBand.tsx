import { Container, Section } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function CtaBand({
  heading,
  body,
  primaryHref = "/contact",
  primaryLabel = "Discuss a partnership",
}: {
  heading: string;
  body?: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    /* Plain navy, deliberately. The hero's arc motif was repeated here
       first and it swept straight through the heading and the buttons:
       the band carries the action, and the identity is already made
       above. One bold surface per page, not two. */
    <Section tone="deep" labelledBy="cta-heading" className="relative">
      <Container width="wide">
        <div className="flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="cta-heading" className="text-2xl text-sand-50 sm:text-3xl">
              {heading}
            </h2>
            {body && (
              <p className="prose-measure mt-4 mb-0 text-lg text-navy-100">
                {body}
              </p>
            )}
          </div>
          {/* Dual CTA: the form, and a direct email for people who would
              rather not fill one in. There is no phone number to offer. */}
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <ButtonLink href={primaryHref} variant="secondary" size="lg">
              {primaryLabel}
            </ButtonLink>
            <ButtonLink href={site.emailHref} variant="onDark" size="lg">
              Email us
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
