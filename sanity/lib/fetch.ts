import { getSanityClient } from "./client";

/**
 * Fetch from Sanity, returning null on any failure.
 *
 * The site must never go down because the CMS is unreachable,
 * misconfigured, or mid-migration. Callers fall back to the typed
 * content in content/ when this returns null — an out-of-date phone
 * number is survivable; a blank complaints page is not.
 */
export async function safeFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
  label = "query",
): Promise<T | null> {
  const client = getSanityClient();
  if (!client) return null;
  try {
    return await client.fetch<T>(query, params);
  } catch (err) {
    console.error(
      `[sanity] ${label} failed, falling back to file content:`,
      err instanceof Error ? err.message : err,
    );
    return null;
  }
}
