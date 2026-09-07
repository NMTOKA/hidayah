import type { PageDoc } from "./types";
import { homePage } from "@/content/pages/home";
import { agedCarePages } from "@/content/pages/aged-care";
import { disabilityPages } from "@/content/pages/disability";
import { providerPages } from "@/content/pages/providers";
import { careerPages } from "@/content/pages/careers";
import { aboutPages } from "@/content/pages/about";
import { legalPages } from "@/content/pages/legal";
import { safeFetch } from "@/sanity/lib/fetch";
import { PAGE_QUERY, ALL_PAGES_QUERY } from "@/sanity/lib/queries";

/**
 * The single content boundary.
 *
 * Reads from Sanity when NEXT_PUBLIC_SANITY_PROJECT_ID is set, and from
 * the typed files in content/ otherwise. Every page in the site reads
 * through these functions, so the switchover needs no other changes.
 *
 * The file content is not dead weight after migration — it is the seed
 * data (`npm run sanity:seed`) and the fallback if Sanity is unreachable
 * at build time.
 */

const filePages: PageDoc[] = [
  homePage,
  ...agedCarePages,
  ...disabilityPages,
  ...providerPages,
  ...careerPages,
  ...aboutPages,
  ...legalPages,
];

// Fail loudly at module load if two pages claim the same URL, rather
// than letting one silently shadow the other at request time.
const seen = new Set<string>();
for (const page of filePages) {
  if (seen.has(page.slug)) throw new Error(`Duplicate page slug: "${page.slug}"`);
  seen.add(page.slug);
}

/** Sanity stores the homepage as slug "/" — the app uses "". */
const normalise = (slug: string) => (slug === "/" ? "" : slug.replace(/^\/|\/$/g, ""));

export async function getAllPages(): Promise<PageDoc[]> {
  const pages = await safeFetch<PageDoc[]>(ALL_PAGES_QUERY, {}, "ALL_PAGES");
  if (pages?.length) return pages.map((p) => ({ ...p, slug: normalise(p.slug) }));
  // Null means Sanity errored; empty means the seed has not run. Either
  // way, serve the file content rather than an empty site.
  return filePages;
}

export async function getPage(slug: string): Promise<PageDoc | undefined> {
  const page = await safeFetch<PageDoc | null>(
    PAGE_QUERY,
    { slug: slug === "" ? "/" : slug },
    "PAGE:" + (slug || "/"),
  );
  if (page) return { ...page, slug: normalise(page.slug) };
  return filePages.find((p) => p.slug === slug);
}

/** Slugs handled by the [...slug] catch-all — excludes the homepage. */
export async function getStaticPageSlugs(): Promise<string[]> {
  const pages = await getAllPages();
  return pages.map((p) => p.slug).filter(Boolean);
}

/** Used by the seed script. Always the files, never Sanity. */
export function getFilePages(): PageDoc[] {
  return filePages;
}
