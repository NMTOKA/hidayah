/**
 * Sanity is optional until a project exists.
 *
 * When NEXT_PUBLIC_SANITY_PROJECT_ID is unset, the site reads content
 * from the typed files in content/. The moment it is set, the same
 * pages read from Sanity instead — no other code changes.
 */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-09-01";

/** Server-only. Needed to write (the seed script) and to read drafts. */
export const token = process.env.SANITY_API_TOKEN;

export const isSanityConfigured = Boolean(projectId);
