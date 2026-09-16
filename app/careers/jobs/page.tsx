import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Container, Section } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { getAllJobs, filterJobs } from "@/lib/content/jobs";
import { CLASSIFICATIONS, EMPLOYMENT_BASES, AU_STATES } from "@/lib/content/types";

export const metadata: Metadata = {
  title: "Find a job",
  description:
    "Domestic assistance roles with Hidayah Care Australia in Melbourne's north. Register with us to hear about roles as they open.",
  alternates: { canonical: "/careers/jobs" },
};

const FILTERS = [
  { name: "classification", label: "Role type", options: CLASSIFICATIONS },
  { name: "basis", label: "Employment basis", options: EMPLOYMENT_BASES },
  { name: "state", label: "State", options: AU_STATES },
] as const;

export default async function JobsPage({ searchParams }: PageProps<"/careers/jobs">) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

  const active = {
    classification: one(sp.classification),
    basis: one(sp.basis),
    state: one(sp.state),
  };
  const all = await getAllJobs();
  const results = filterJobs(all, active);
  const hasFilters = Object.values(active).some(Boolean);
  /* Nothing published at all is a different situation from a filter that
     matched nothing, and it deserves a different answer. Filtering an empty
     board is also pointless, so the filter form is hidden in that case. */
  const boardIsEmpty = all.length === 0;

  return (
    <>
      <Header />
      <main id="main">
        <section className="border-b border-sand-200 bg-jade-100">
          <Container width="wide">
            <div className="py-14 sm:py-20">
              <h1 className="text-3xl sm:text-4xl">Find a job</h1>
              <p className="prose-measure mt-5 text-lg text-ink-600">
                {boardIsEmpty
                  ? "We have no vacancies open right now. Register with us and we will contact you when something suits — we would rather hear from you before a role opens than advertise into a rush."
                  : "Roles across aged care, disability and community settings. If nothing here suits, register with us and we will contact you when something does."}
              </p>
            </div>
          </Container>
        </section>

        <Section tone="sand">
          <Container width="wide">
            {/* A plain GET form. Filtering happens on the server, so this
                works with JavaScript disabled and every filtered view has
                its own shareable URL. */}
            {!boardIsEmpty && (
            <form method="get" className="rounded-card border border-sand-200 bg-white p-6">
              <h2 className="text-xl">Filter roles</h2>
              <div className="mt-5 grid gap-5 md:grid-cols-3">
                {FILTERS.map((f) => (
                  <div key={f.name}>
                    <label
                      htmlFor={f.name}
                      className="block font-semibold text-ink-900"
                    >
                      {f.label}
                    </label>
                    <select
                      id={f.name}
                      name={f.name}
                      defaultValue={active[f.name] ?? ""}
                      className="mt-2 min-h-[var(--tap-min)] w-full rounded-button border border-ink-600 bg-white px-3 py-2 text-base text-ink-900"
                    >
                      <option value="">All</option>
                      {f.options.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[var(--tap-min)] items-center justify-center rounded-button bg-jade-700 px-6 py-3 font-semibold text-sand-50 hover:bg-jade-900"
                >
                  Apply filters
                </button>
                {hasFilters && (
                  <Link href="/careers/jobs" className="font-semibold">
                    Clear filters
                  </Link>
                )}
              </div>
            </form>
            )}

            {/* aria-live so a screen reader hears the count change after
                the page reloads with new results. */}
            {!boardIsEmpty && (
              <p aria-live="polite" className="mt-8 font-semibold text-ink-900">
                {results.length} {results.length === 1 ? "role" : "roles"} found
              </p>
            )}

            {boardIsEmpty ? (
              <div className="rounded-card border border-sand-200 bg-white p-8">
                <h2 className="text-xl">No vacancies open at the moment</h2>
                <p className="mt-3 text-ink-600">
                  Rather than leave old roles up, we take them down when they are filled. If
                  you would like to do domestic assistance work in Melbourne&apos;s north, register with us — we will
                  contact you when something suits, and we look at registrations first.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/careers/register">Register with us</ButtonLink>
                  <ButtonLink href="/careers/why-hidayah" variant="ghost">
                    What working here is like
                  </ButtonLink>
                </div>
              </div>
            ) : results.length === 0 ? (
              <div className="mt-6 rounded-card border border-sand-200 bg-white p-8">
                <h2 className="text-xl">No roles match those filters</h2>
                <p className="mt-3 text-ink-600">
                  Try widening your search, or register with us and we will contact you when
                  something suitable comes up.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/careers/jobs" variant="ghost">
                    Clear filters
                  </ButtonLink>
                  <ButtonLink href="/careers/register">Register with us</ButtonLink>
                </div>
              </div>
            ) : (
              <ul className="m-0 mt-6 grid list-none gap-5 p-0 lg:grid-cols-2">
                {results.map((job) => (
                  <li key={job.slug}>
                    <Link
                      href={`/careers/jobs/${job.slug}`}
                      className="group flex h-full flex-col rounded-card border border-sand-200 bg-white p-6 no-underline shadow-card transition-colors hover:border-jade-500"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-jade-100 px-2 py-1 text-xs font-semibold text-jade-900">
                          {job.classification}
                        </span>
                        <span className="rounded bg-gold-100 px-2 py-1 text-xs font-semibold text-gold-800">
                          {job.basis}
                        </span>
                        {job.featured && (
                          <span className="rounded bg-jade-700 px-2 py-1 text-xs font-semibold text-sand-50">
                            Featured
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 text-xl group-hover:underline">{job.title}</h3>
                      <p className="mt-1 mb-0 font-semibold text-ink-600">
                        {job.suburb}, {job.state}
                      </p>
                      {job.salary && (
                        <p className="mt-1 mb-0 text-ink-600">{job.salary}</p>
                      )}
                      <p className="mt-3 mb-0 text-ink-600">{job.summary}</p>
                      <span aria-hidden="true" className="mt-5 font-semibold text-jade-700">
                        View role →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
