import type { MetadataRoute } from "next";
import { getAllPages } from "@/lib/content/source";
import { getAllJobs } from "@/lib/content/jobs";
import { getAllPosts } from "@/lib/content/posts";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const pages = (await getAllPages()).map((p) => ({
    url: p.slug ? `${site.url}/${p.slug}` : site.url,
    lastModified: now,
    // The homepage and the three audience entry points matter most.
    priority: p.slug === "" ? 1 : p.slug.includes("/") ? 0.6 : 0.8,
    changeFrequency: "monthly" as const,
  }));

  const routes = [
    "contact",
    "refer",
    "refer-a-worker",
    "careers/jobs",
    "careers/register",
    "insights",
  ].map((r) => ({
    url: `${site.url}/${r}`,
    lastModified: now,
    priority: 0.7,
    changeFrequency: "weekly" as const,
  }));

  const jobs = (await getAllJobs()).map((j) => ({
    url: `${site.url}/careers/jobs/${j.slug}`,
    lastModified: new Date(j.postedAt),
    priority: 0.6,
    changeFrequency: "daily" as const,
  }));

  const posts = (await getAllPosts()).map((p) => ({
    url: `${site.url}/insights/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    priority: 0.5,
    changeFrequency: "yearly" as const,
  }));

  return [...pages, ...routes, ...jobs, ...posts];
}
