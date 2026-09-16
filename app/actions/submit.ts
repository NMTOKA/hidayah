"use server";

import { getDb } from "@/lib/db/client";
import {
  enquirySchema,
  applicationSchema,
  referralSchema,
  ENQUIRY_KINDS,
} from "@/lib/validation/forms";
import { notifyEnquiry, notifyApplication, notifyReferral } from "@/lib/email/send";
import { site } from "@/lib/site";

/**
 * What we tell someone after their submission is saved.
 *
 * The site is publicly reachable and its forms work, but email is not
 * configured in production yet (no RESEND_API_KEY / ENQUIRY_TO_EMAIL), so a
 * submission can land in Postgres with nobody notified. Promising a
 * two-business-day response in that state would be a promise the system
 * cannot keep — and for a complaint, one carrying regulatory timeframes.
 *
 * So the message follows what actually happened. When the notification went
 * out, it says so. When it did not, it says the submission is recorded, and
 * gives the email address, which goes straight to a monitored mailbox. This corrects itself the
 * moment Resend is configured — there is nothing here to remember to undo.
 *
 * Unnotified rows:
 *   SELECT * FROM enquiries WHERE notified_at IS NULL ORDER BY created_at;
 */
function outcome(notified: boolean, delivered: string, isComplaint = false): string {
  if (notified) return delivered;
  const call = `Please also email us at ${site.email} so someone can pick it up`;
  return isComplaint
    ? `Thank you — your complaint is recorded and it will not be lost. ${call}, ` +
      `or go straight to the Aged Care Quality and Safety Commission on 1800 951 822. ` +
      `You do not have to come to us first.`
    : `Thank you — your message is recorded. ${call}, rather than wait for a reply.`;
}

export type FormState = {
  ok: boolean;
  /** Field-level errors, keyed by field name. */
  errors?: Record<string, string>;
  /** Message shown to the person after submission. */
  message?: string;
};

/** Turn a Zod error into a flat map the form components can render. */
function fieldErrors(issues: { path: PropertyKey[]; message: string }[]) {
  const out: Record<string, string> = {};
  for (const i of issues) {
    const key = String(i.path[0] ?? "form");
    if (!out[key]) out[key] = i.message;
  }
  return out;
}

const FAILED =
  `Something went wrong saving your message. Please email us at ${site.email} ` +
  `so this does not get lost.`;

/**
 * Mark a row as notified. Never throws — if this fails the person has
 * still been helped and the team has still been emailed; the only cost
 * is that the row looks unnotified, which is the safe direction to err.
 */
async function markNotified(
  sql: NonNullable<ReturnType<typeof getDb>>,
  table: "enquiries" | "job_applications" | "referrals",
  id: string,
) {
  try {
    if (table === "enquiries") {
      await sql`UPDATE enquiries SET notified_at = now() WHERE id = ${id}::uuid`;
    } else if (table === "job_applications") {
      await sql`UPDATE job_applications SET notified_at = now() WHERE id = ${id}::uuid`;
    } else {
      await sql`UPDATE referrals SET notified_at = now() WHERE id = ${id}::uuid`;
    }
  } catch (err) {
    console.error(`[${table}] could not set notified_at for ${id}`, err);
  }
}

export async function submitEnquiry(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const raw = Object.fromEntries(formData) as Record<string, string>;
  const parsed = enquirySchema.safeParse({
    ...raw,
    consent: raw.consent === "on" || raw.consent === "true",
  });

  if (!parsed.success) {
    return { ok: false, errors: fieldErrors(parsed.error.issues) };
  }
  // Honeypot filled means a bot. Return success so it does not retry.
  if (parsed.data.company) return { ok: true, message: "Thank you." };

  const sql = getDb();
  if (!sql) {
    console.warn("[enquiry] DATABASE_URL unset — submission not persisted");
    return { ok: false, message: FAILED };
  }

  const d = parsed.data;
  let id: string;
  try {
    // The row is written before any email is attempted. Persisting the
    // submission is the part that must not fail.
    const [row] = await sql`
      INSERT INTO enquiries (kind, name, email, phone, postcode, message, consent, source_path)
      VALUES (${d.kind}::enquiry_kind, ${d.name}, ${d.email || null}, ${d.phone || null},
              ${d.postcode || null}, ${d.message}, ${d.consent}, ${d.sourcePath ?? null})
      RETURNING id
    `;
    id = row.id as string;
  } catch (err) {
    console.error("[enquiry] insert failed", err);
    return { ok: false, message: FAILED };
  }

  const kindLabel =
    ENQUIRY_KINDS.find((k) => k.value === d.kind)?.label ?? d.kind;

  const notified = await notifyEnquiry({
    kind: d.kind,
    kindLabel,
    name: d.name,
    email: d.email || undefined,
    phone: d.phone || undefined,
    postcode: d.postcode || undefined,
    message: d.message,
    id,
  });
  if (notified) await markNotified(sql, "enquiries", id);

  return {
    ok: true,
    message: outcome(
      notified,
      "Thank you — we have your message. We aim to respond within two business days. " +
        `If it is urgent, please email us at ${site.email}.`,
      d.kind === "complaint",
    ),
  };
}

export async function submitApplication(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const raw = Object.fromEntries(formData) as Record<string, string>;
  const parsed = applicationSchema.safeParse({
    ...raw,
    consent: raw.consent === "on" || raw.consent === "true",
    rightToWork: raw.rightToWork === "on" || raw.rightToWork === "true",
  });

  if (!parsed.success) {
    return { ok: false, errors: fieldErrors(parsed.error.issues) };
  }
  if (parsed.data.company) return { ok: true, message: "Thank you." };

  const sql = getDb();
  if (!sql) {
    console.warn("[application] DATABASE_URL unset — submission not persisted");
    return { ok: false, message: FAILED };
  }

  const d = parsed.data;
  let id: string;
  try {
    const [row] = await sql`
      INSERT INTO job_applications
        (job_slug, job_reference, first_name, last_name, email, phone, postcode,
         state, profession, right_to_work, languages, message, consent)
      VALUES
        (${d.jobSlug ?? null}, ${d.jobReference ?? null}, ${d.firstName}, ${d.lastName},
         ${d.email}, ${d.phone}, ${d.postcode || null}, ${d.state ?? null},
         ${d.profession ?? null}, ${d.rightToWork ?? null}, ${d.languages ?? null},
         ${d.message ?? null}, ${d.consent})
      RETURNING id
    `;
    id = row.id as string;
  } catch (err) {
    console.error("[application] insert failed", err);
    return { ok: false, message: FAILED };
  }

  const notified = await notifyApplication({
    firstName: d.firstName,
    lastName: d.lastName,
    email: d.email,
    phone: d.phone,
    postcode: d.postcode || undefined,
    state: d.state,
    profession: d.profession,
    languages: d.languages,
    message: d.message,
    jobSlug: d.jobSlug,
    id,
  });
  if (notified) await markNotified(sql, "job_applications", id);

  return {
    ok: true,
    message: outcome(
      notified,
      "Thank you — your registration is with us. Someone from our team will be in touch. " +
        "You can send your CV later; we will ask for it when we contact you.",
    ),
  };
}

export async function submitReferral(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const raw = Object.fromEntries(formData) as Record<string, string>;
  const parsed = referralSchema.safeParse({
    ...raw,
    consentObtained: raw.consentObtained === "on" || raw.consentObtained === "true",
  });

  if (!parsed.success) {
    return { ok: false, errors: fieldErrors(parsed.error.issues) };
  }
  if (parsed.data.company) return { ok: true, message: "Thank you." };

  const sql = getDb();
  if (!sql) {
    console.warn("[referral] DATABASE_URL unset — submission not persisted");
    return { ok: false, message: FAILED };
  }

  const d = parsed.data;
  let id: string;
  try {
    const [row] = await sql`
      INSERT INTO referrals
        (referrer_name, referrer_org, referrer_email, referrer_phone, client_initials,
         client_postcode, service_needed, funding_type, urgency, notes, consent_obtained)
      VALUES
        (${d.referrerName}, ${d.referrerOrg ?? null}, ${d.referrerEmail},
         ${d.referrerPhone || null}, ${d.clientInitials ?? null}, ${d.clientPostcode || null},
         ${d.serviceNeeded}, ${d.fundingType ?? null}, ${d.urgency ?? null},
         ${d.notes ?? null}, ${d.consentObtained})
      RETURNING id
    `;
    id = row.id as string;
  } catch (err) {
    console.error("[referral] insert failed", err);
    return { ok: false, message: FAILED };
  }

  const notified = await notifyReferral({
    referrerName: d.referrerName,
    referrerOrg: d.referrerOrg,
    referrerEmail: d.referrerEmail,
    referrerPhone: d.referrerPhone || undefined,
    clientInitials: d.clientInitials,
    clientPostcode: d.clientPostcode || undefined,
    serviceNeeded: d.serviceNeeded,
    fundingType: d.fundingType,
    urgency: d.urgency,
    notes: d.notes,
    id,
  });
  if (notified) await markNotified(sql, "referrals", id);

  return {
    ok: true,
    message: outcome(
      notified,
      "Thank you — we have the referral. We will come back to you within two business days " +
        "with a clear yes or no on capacity.",
    ),
  };
}
