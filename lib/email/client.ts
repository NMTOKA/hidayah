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

/** Verified sending domain. Must be configured in Resend before launch. */
export const FROM =
  process.env.RESEND_FROM ?? "Hidayah Health Care <noreply@hidayahhealthcare.com.au>";

/**
 * Where each enquiry type is routed. Falls back to ENQUIRY_TO_EMAIL so
 * a single inbox works until the team splits them out.
 */
export function inboxFor(kind: string): string | null {
  const fallback = process.env.ENQUIRY_TO_EMAIL ?? null;
  const map: Record<string, string | undefined> = {
    aged_care: process.env.INBOX_AGED_CARE,
    disability_ndis: process.env.INBOX_NDIS,
    staffing: process.env.INBOX_STAFFING,
    careers: process.env.INBOX_CAREERS,
    // Complaints must reach someone accountable, not a general inbox.
    complaint: process.env.INBOX_COMPLAINTS,
    accessibility: process.env.INBOX_ACCESSIBILITY,
  };
  return map[kind] ?? fallback;
}
