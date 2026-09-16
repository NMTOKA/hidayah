import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Container, Section } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <Section tone="sand">
          <Container width="narrow">
            <h1 className="text-3xl sm:text-4xl">We could not find that page</h1>
            <p className="mt-5 text-lg text-ink-600">
              The page may have moved, or the link may be out of date. Here is where most
              people are heading.
            </p>
            <ul className="mt-8 list-none space-y-3 p-0">
              {[
                ["What we deliver", "/services"],
                ["How the arrangement works", "/services/how-we-work-together"],
                ["Who we partner with", "/sectors/home-care-providers"],
                ["Find a job", "/careers/jobs"],
                ["Contact us", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="text-lg font-semibold">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/">Go to the homepage</ButtonLink>
              <a
                href={site.emailHref}
                className="inline-flex min-h-[var(--tap-min)] items-center justify-center rounded-button border border-jade-700 px-6 py-3 font-semibold text-jade-700 no-underline hover:bg-jade-100"
              >
                Email {site.email}
              </a>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
