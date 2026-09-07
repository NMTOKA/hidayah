import "server-only";
import { getResend, getFrom, inboxFor } from "./client";
import {
  enquiryNotification,
  enquiryConfirmation,
  applicationNotification,
  applicationConfirmation,
  referralNotification,
  referralConfirmation,
} from "./templates";

/**
 * Email is best-effort and never blocks a submission.
 *
 * The row is written to Postgres first. If sending then fails — bad key,
 * Resend outage, unverified domain — the submission is still safe and
 * `notified_at` stays NULL, so unnotified rows can be found with:
 *
 *   SELECT * FROM enquiries WHERE notified_at IS NULL ORDER BY created_at;
 *
 * Returns true only when the team notification actually sent. The
 * confirmation to the person is genuinely optional — failing to send it
 * should not mark the submission unnotified.
 */
async function send(
  to: string,
  subject: string,
  html: string,
  replyTo?: string,
): Promise<boolean> {
  const resend = getResend();
  if (!resend) return false;
  const from = getFrom();
  if (!from) return false;
  try {
    const { error } = await resend.emails.send({
      from,
      to,
      subject,
      html,
      ...(replyTo ? { replyTo } : {}),
    });
    if (error) {
      console.error("[email] send rejected:", error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[email] send threw:", err instanceof Error ? err.message : err);
    return false;
  }
}

type EnquiryEmail = Parameters<typeof enquiryNotification>[0];

export async function notifyEnquiry(d: EnquiryEmail): Promise<boolean> {
  const to = inboxFor(d.kind);
  if (!to) {
    console.warn("[email] no inbox configured — enquiry not notified:", d.id);
    return false;
  }
  const n = enquiryNotification(d);
  // Reply-to their address so staff can just hit reply.
  const notified = await send(to, n.subject, n.html, d.email);

  if (d.email) {
    const c = enquiryConfirmation(d.name, d.kind === "complaint");
    await send(d.email, c.subject, c.html);
  }
  return notified;
}

type ApplicationEmail = Parameters<typeof applicationNotification>[0];

export async function notifyApplication(d: ApplicationEmail): Promise<boolean> {
  const to = inboxFor("careers");
  if (!to) {
    console.warn("[email] no inbox configured — application not notified:", d.id);
    return false;
  }
  const n = applicationNotification(d);
  const notified = await send(to, n.subject, n.html, d.email);

  const c = applicationConfirmation(d.firstName);
  await send(d.email, c.subject, c.html);
  return notified;
}

type ReferralEmail = Parameters<typeof referralNotification>[0];

export async function notifyReferral(d: ReferralEmail): Promise<boolean> {
  // Referrals can be for either stream, so they go to the general inbox
  // unless a dedicated referrals inbox is configured.
  const to = process.env.INBOX_REFERRALS ?? inboxFor("general");
  if (!to) {
    console.warn("[email] no inbox configured — referral not notified:", d.id);
    return false;
  }
  const n = referralNotification(d);
  const notified = await send(to, n.subject, n.html, d.referrerEmail);

  const c = referralConfirmation(d.referrerName);
  await send(d.referrerEmail, c.subject, c.html);
  return notified;
}
