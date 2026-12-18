import "server-only";
import { Resend } from "resend";

/**
 * Returns null when RESEND_API_KEY is unset, so local development and
 * CI work without secrets. Callers must treat email as best-effort:
 * a submission is already saved to Postgres before any email is sent,
 * and an email failure must never fail the person's request.
 */
let cached: Resend | null = null;

export function getResend(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  cached ??= new Resend(key);
  return cached;
}

/**
 * Sending identity.
 *
 * No silent default: falling back to an address on an unverified domain
 * makes every send fail while looking configured, which is exactly the
 * failure mode this whole layer is built to avoid. An unset value is
 * surfaced loudly instead, and getResend() refuses to send without it.
 */
export function getFrom(): string | null {
  const from = process.env.RESEND_FROM;
  if (!from) {
    console.error(
      "[email] RESEND_FROM is not set — refusing to send. " +
        "Set it in .env.local (see .env.example).",
    );
    return null;
  }
  return from;
}

/**
 * Where each enquiry type is routed. Falls back to ENQUIRY_TO_EMAIL so
 * a single inbox works until the team splits them out.
 *
 * ⚠️ As of 9 Sep 2026 production has neither RESEND_API_KEY nor
 * ENQUIRY_TO_EMAIL set, so every submission saves to Postgres and nobody is
 * emailed. The forms tell people that (see `outcome()` in
 * app/actions/submit.ts) rather than promising a reply, but the gap is real
 * and complaints carry regulatory timeframes. Find anything unnotified with:
 *
 *   SELECT * FROM enquiries WHERE notified_at IS NULL ORDER BY created_at;
 *   SELECT * FROM job_applications WHERE notified_at IS NULL ORDER BY created_at;
 *   SELECT * FROM referrals WHERE notified_at IS NULL ORDER BY created_at;
 */
export function inboxFor(kind: string): string | null {
  const fallback = process.env.ENQUIRY_TO_EMAIL ?? null;
  const map: Record<string, string | undefined> = {
    // `aged_care` is a retired enquiry_kind — see lib/validation/forms.ts.
    // No inbox, so anything historical falls back to ENQUIRY_TO_EMAIL.
    disability_ndis: process.env.INBOX_NDIS,
    staffing: process.env.INBOX_STAFFING,
    careers: process.env.INBOX_CAREERS,
    // Complaints must reach someone accountable, not a general inbox.
    complaint: process.env.INBOX_COMPLAINTS,
    accessibility: process.env.INBOX_ACCESSIBILITY,
  };
  return map[kind] ?? fallback;
}
