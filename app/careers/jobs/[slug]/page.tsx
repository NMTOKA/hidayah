import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Container, Section } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { getAllJobs, getJob } from "@/lib/content/jobs";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  const all = await getAllJobs();
  return all.map((j) => ({ slug: j.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/careers/jobs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job) return {};
  return {
    title: `${job.title} — ${job.suburb}, ${job.state}`,
    description: job.summary,
    alternates: { canonical: `/careers/jobs/${job.slug}` },
  };
}

export default async function JobPage({ params }: PageProps<"/careers/jobs/[slug]">) {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job) notFound();

  /* JobPosting structured data — this is what gets the role into
     Google Jobs, which is where most care workers actually search. */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.summary,
    identifier: { "@type": "PropertyValue", name: site.name, value: job.reference },
    datePosted: job.postedAt,
    ...(job.closesAt ? { validThrough: job.closesAt } : {}),
    employmentType: job.basis.toUpperCase().replace(" ", "_"),
    hiringOrganization: {
      "@type": "Organization",
      name: site.name,
      sameAs: site.url,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.suburb,
        addressRegion: job.state,
        addressCountry: "AU",
      },
    },
  };

  return (
    <>
      <Header />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <section className="border-b border-sand-200 bg-navy-100">
          <Container width="wide">
            <div className="py-12 sm:py-16">
              <p className="m-0">
                <Link href="/careers/jobs" className="font-semibold">
                  ← All roles
                </Link>
              </p>
              <h1 className="mt-4 text-3xl sm:text-4xl">{job.title}</h1>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded bg-white px-3 py-1 text-sm font-semibold text-navy-900">
                  {job.classification}
                </span>
                <span className="rounded bg-white px-3 py-1 text-sm font-semibold text-navy-900">
                  {job.basis}
                </span>
                <span className="rounded bg-white px-3 py-1 text-sm font-semibold text-navy-900">
                  {job.suburb}, {job.state}
                </span>
              </div>
              {job.salary && (
                <p className="mt-5 mb-0 text-lg font-semibold text-ink-900">{job.salary}</p>
              )}
              <div className="mt-8">
                <ButtonLink href={`/careers/register?job=${job.slug}`} size="lg">
                  Apply for this role
                </ButtonLink>
              </div>
            </div>
          </Container>
        </section>

        <Section tone="sand">
          <Container width="wide">
            <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
              <div>
                <h2 className="text-2xl">About the role</h2>
                <p className="prose-measure mt-4 text-lg text-ink-600">{job.summary}</p>

                <h2 className="mt-10 text-2xl">What you will be doing</h2>
                <ul className="prose-measure mt-4 list-disc space-y-2 pl-6 text-ink-600">
                  {job.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>

                <h2 className="mt-10 text-2xl">What you need</h2>
                <ul className="prose-measure mt-4 list-disc space-y-2 pl-6 text-ink-600">
                  {job.requirements.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>

              <aside className="h-fit rounded-card border border-sand-200 bg-white p-6">
                <h2 className="text-xl">Role details</h2>
                <dl className="mt-4 space-y-3">
                  {[
                    ["Reference", job.reference],
                    ["Location", `${job.suburb}, ${job.state}`],
                    ["Basis", job.basis],
                    [
                      "Posted",
                      new Date(job.postedAt).toLocaleDateString("en-AU", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }),
                    ],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-sm font-semibold uppercase tracking-wider text-ink-600">
                        {k}
                      </dt>
                      <dd className="m-0 text-ink-900">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6">
                  <ButtonLink href={`/careers/register?job=${job.slug}`} className="w-full">
                    Apply now
                  </ButtonLink>
                </div>
                <p className="mt-4 mb-0 text-sm text-ink-600">
                  Questions before applying?{" "}
                  <a href={site.emailHref} className="font-semibold break-all">
                    Email {site.email}
                  </a>
                </p>
              </aside>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
