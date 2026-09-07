import { jobs as fileJobs } from "@/content/jobs";
import type { Job, Classification, EmploymentBasis, AuState } from "./types";
import { safeFetch } from "@/sanity/lib/fetch";
import { JOBS_QUERY, JOB_QUERY } from "@/sanity/lib/queries";

function sortJobs(list: Job[]): Job[] {
  return [...list].sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
    return b.postedAt.localeCompare(a.postedAt);
  });
}

export async function getAllJobs(): Promise<Job[]> {
  const list = await safeFetch<Job[]>(JOBS_QUERY, {}, "JOBS");
  if (list?.length) return sortJobs(list);
  return sortJobs(fileJobs);
}

export async function getJob(slug: string): Promise<Job | undefined> {
  const job = await safeFetch<Job | null>(JOB_QUERY, { slug }, "JOB:" + slug);
  if (job) return job;
  return fileJobs.find((j) => j.slug === slug);
}

export function getFileJobs(): Job[] {
  return fileJobs;
}

export type JobFilters = {
  classification?: string;
  basis?: string;
  state?: string;
};

/** Filtering runs on the server from search params, so the job board
 *  works with JavaScript disabled and every filtered view is linkable. */
export function filterJobs(all: Job[], f: JobFilters): Job[] {
  return all.filter(
    (j) =>
      (!f.classification || j.classification === f.classification) &&
      (!f.basis || j.basis === f.basis) &&
      (!f.state || j.state === f.state),
  );
}

export type { Classification, EmploymentBasis, AuState };
