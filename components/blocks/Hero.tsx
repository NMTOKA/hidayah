import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function Hero({
  eyebrow,
  heading,
  body,
  primary,
  secondary,
}: {
  eyebrow?: string;
  heading: string;
  body: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="border-b border-sand-200 bg-jade-100">
      <Container width="wide">
        <div className="py-16 sm:py-24">
          {eyebrow && (
            <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-gold-800">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-3 max-w-4xl text-3xl sm:text-4xl">
            {heading}
          </h1>
          <p className="prose-measure mt-6 text-lg text-ink-600">
            {body}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            {primary && (
              <ButtonLink href={primary.href} size="lg">
                {primary.label}
              </ButtonLink>
            )}
            {secondary && (
              <ButtonLink href={secondary.href} variant="ghost" size="lg">
                {secondary.label}
              </ButtonLink>
            )}
          </div>
          <p className="mt-6 mb-0 text-ink-600">
            Prefer to write to us directly?{" "}
            <a href={site.emailHref} className="font-semibold break-all">
              Email {site.email}
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}
