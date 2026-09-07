import "server-only";
import { neon } from "@neondatabase/serverless";

/**
 * Neon Postgres, ap-southeast-2 (Sydney).
 *
 * Submissions contain health information — sensitive information under
 * the Privacy Act 1988 — so they are stored in Australia rather than in
 * a marketing tool or an overseas form service.
 *
 * Returns null when DATABASE_URL is unset so local development and CI
 * work without secrets. Callers must handle null rather than assume a
 * connection: silently dropping an enquiry from a family seeking care
 * is the worst failure this codebase could have.
 */
export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  return neon(url);
}

export const isDbConfigured = () => Boolean(process.env.DATABASE_URL);
