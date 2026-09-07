import { createClient, type SanityClient } from "next-sanity";
import { projectId, dataset, apiVersion } from "../env";

let cached: SanityClient | null = null;

export function getSanityClient(): SanityClient | null {
  if (!projectId) return null;
  cached ??= createClient({
    projectId,
    dataset,
    apiVersion,
    // Published content only, served from the CDN. Draft previews would
    // need a token and perspective: 'previewDrafts'.
    useCdn: true,
    perspective: "published",
  });
  return cached;
}
