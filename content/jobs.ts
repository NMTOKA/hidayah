import type { Job } from "@/lib/content/types";

/**
 * Published vacancies. Empty on purpose.
 *
 * `/careers/jobs` renders an honest empty state from this, and
 * `app/sitemap.ts` and the JobPosting structured data both derive from it,
 * so nothing advertises a role that does not exist.
 *
 * When Sanity is provisioned this becomes a `job` document type.
 */
export const jobs: Job[] = [];

/**
 * No draft vacancies.
 *
 * Six example roles used to live here — they were written to build and test
 * the board, the filters and the JobPosting structured data, and were pulled
 * from `jobs` in Sep 2026 because the reference numbers, pay ranges and
 * posted dates were all invented and the site is publicly reachable.
 *
 * They were deleted outright in Dec 2026 when Hidayah repositioned to NDIS
 * only: four of the six were aged care roles, and the other two named regions
 * (Geelong, Ballarat) we do not serve. Keeping them as "drafts" would have
 * meant keeping fabricated aged care vacancies in the repository for no
 * benefit. Their six slugs redirect permanently to `/careers/jobs`; see
 * next.config.ts.
 *
 * To publish a real vacancy, add a `Job` to `jobs` above. Every field must
 * be real — `salary` and `reference` in particular, because both are emitted
 * in JobPosting structured data and picked up by Google Jobs. Set
 * `classification` from `CLASSIFICATIONS` in lib/content/types.ts.
 */
export const draftJobs: Job[] = [];
