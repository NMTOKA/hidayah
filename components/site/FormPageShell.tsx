import type { ReactNode } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Container, Section } from "@/components/ui/Container";
import { site } from "@/lib/site";

export function FormPageShell({
  eyebrow,
  heading,
  intro,
  aside,
  children,
}: {
  eyebrow: string;
  heading: string;
  intro: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <Header />
      <main id="main">
        <section className="border-b border-sand-200 bg-jade-100">
          <Container width="wide">
            <div className="py-14 sm:py-20">
              <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-gold-800">
                {eyebrow}
              </p>
              <h1 className="mt-3 text-3xl sm:text-4xl">{heading}</h1>
              <p className="prose-measure mt-5 text-lg text-ink-600">{intro}</p>
              <p className="mt-5 mb-0 text-ink-600">
                Would rather email?{" "}
                <a href={site.emailHref} className="font-semibold break-all">
                  {site.email}
                </a>
              </p>
            </div>
          </Container>
        </section>
        <Section tone="sand">
          <Container width="wide">
            <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
              <div>{children}</div>
              {aside && <aside className="h-fit">{aside}</aside>}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
