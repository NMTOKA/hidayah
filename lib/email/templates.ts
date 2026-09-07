import { site } from "@/lib/site";

/* Plain, table-free HTML. Email clients are not browsers — no external
   CSS, no web fonts, no flexbox. Brand colours are inlined as literals
   because email clients do not support CSS custom properties. */

const JADE = "#0F5C52";
const INK = "#14211E";
const SAND = "#FAF7F2";
const MUTED = "#4A5A55";

function shell(title: string, bodyHtml: string, banner?: string) {
  return `<!doctype html><html lang="en"><body style="margin:0;padding:24px;background:${SAND};font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:${INK};font-size:16px;line-height:1.6">
<div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #EDE6DA;border-radius:10px;overflow:hidden">
${banner ? `<div style="background:#A32A1E;color:#ffffff;padding:12px 24px;font-weight:700">${banner}</div>` : ""}
<div style="background:${JADE};color:${SAND};padding:20px 24px">
  <div style="font-size:20px;font-weight:700">Hidayah Health Care Australia</div>
  <div style="font-size:14px;opacity:.85">${title}</div>
</div>
<div style="padding:24px">${bodyHtml}</div>
</div>
<p style="max-width:600px;margin:16px auto 0;font-size:12px;color:${MUTED}">
Sent by the Hidayah website. Submissions are stored in Australia.
</p>
</body></html>`;
}

function rows(pairs: [string, string | null | undefined][]) {
  return pairs
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:${MUTED};vertical-align:top;white-space:nowrap">${k}</td>
         <td style="padding:6px 0;font-weight:600">${escapeHtml(String(v))}</td></tr>`,
    )
    .join("");
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}

const paragraph = (text: string) =>
  `<p style="margin:0 0 14px">${escapeHtml(text)}</p>`;

/* ---------- Team notifications ---------- */

export function enquiryNotification(d: {
  kind: string;
  kindLabel: string;
  name: string;
  email?: string;
  phone?: string;
  postcode?: string;
  message: string;
  id: string;
}) {
  const isComplaint = d.kind === "complaint";
  const body = `
<table style="border-collapse:collapse;width:100%;font-size:15px">${rows([
    ["Type", d.kindLabel],
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Postcode", d.postcode],
    ["Reference", d.id],
  ])}</table>
<div style="margin-top:20px;padding:16px;background:${SAND};border-radius:8px">
  <div style="font-size:13px;color:${MUTED};margin-bottom:8px">Message</div>
  <div style="white-space:pre-wrap">${escapeHtml(d.message)}</div>
</div>
${
  isComplaint
    ? `<p style="margin:20px 0 0;padding:14px;background:#FBF1DC;border-radius:8px;font-size:14px">
Acknowledge within <strong>2 business days</strong> and respond within <strong>30 days</strong>.
The person may also go directly to the Aged Care Quality and Safety Commission (1800 951 822)
or the NDIS Commission (1800 035 544) at any time.</p>`
    : `<p style="margin:20px 0 0;font-size:14px;color:${MUTED}">Target response: 2 business days.</p>`
}`;
  return {
    subject: isComplaint
      ? `[COMPLAINT] ${d.name} — action required`
      : `New enquiry: ${d.kindLabel} — ${d.name}`,
    html: shell(
      isComplaint ? "Complaint received" : "New enquiry",
      body,
      isComplaint ? "COMPLAINT — regulatory timeframes apply" : undefined,
    ),
  };
}

export function applicationNotification(d: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  postcode?: string;
  state?: string;
  profession?: string;
  languages?: string;
  message?: string;
  jobSlug?: string;
  id: string;
}) {
  const body = `
<table style="border-collapse:collapse;width:100%;font-size:15px">${rows([
    ["Name", `${d.firstName} ${d.lastName}`],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Location", [d.postcode, d.state].filter(Boolean).join(" ")],
    ["Profession", d.profession],
    ["Languages", d.languages],
    ["Applying for", d.jobSlug],
    ["Reference", d.id],
  ])}</table>
${
  d.message
    ? `<div style="margin-top:20px;padding:16px;background:${SAND};border-radius:8px">
  <div style="font-size:13px;color:${MUTED};margin-bottom:8px">Their note</div>
  <div style="white-space:pre-wrap">${escapeHtml(d.message)}</div></div>`
    : ""
}
<p style="margin:20px 0 0;font-size:14px;color:${MUTED}">No CV yet — ask for it and their compliance documents when you make contact.</p>`;
  return {
    subject: d.jobSlug
      ? `Application: ${d.firstName} ${d.lastName} — ${d.jobSlug}`
      : `New registration: ${d.firstName} ${d.lastName}`,
    html: shell("Candidate registration", body),
  };
}

export function referralNotification(d: {
  referrerName: string;
  referrerOrg?: string;
  referrerEmail: string;
  referrerPhone?: string;
  clientInitials?: string;
  clientPostcode?: string;
  serviceNeeded: string;
  fundingType?: string;
  urgency?: string;
  notes?: string;
  id: string;
}) {
  const urgent = d.urgency === "Immediate";
  const body = `
<table style="border-collapse:collapse;width:100%;font-size:15px">${rows([
    ["From", d.referrerName],
    ["Organisation", d.referrerOrg],
    ["Email", d.referrerEmail],
    ["Phone", d.referrerPhone],
    ["Client", [d.clientInitials, d.clientPostcode].filter(Boolean).join(", ")],
    ["Support needed", d.serviceNeeded],
    ["Funding", d.fundingType],
    ["Urgency", d.urgency],
    ["Reference", d.id],
  ])}</table>
${
  d.notes
    ? `<div style="margin-top:20px;padding:16px;background:${SAND};border-radius:8px">
  <div style="font-size:13px;color:${MUTED};margin-bottom:8px">Notes</div>
  <div style="white-space:pre-wrap">${escapeHtml(d.notes)}</div></div>`
    : ""
}
<p style="margin:20px 0 0;padding:14px;background:#FBF1DC;border-radius:8px;font-size:14px">
We promise referrers a <strong>yes or no within 2 business days</strong>. A quick no is better than silence.</p>`;
  return {
    subject: urgent
      ? `[URGENT] Referral from ${d.referrerName} — ${d.serviceNeeded}`
      : `Referral from ${d.referrerName} — ${d.serviceNeeded}`,
    html: shell("New referral", body, urgent ? "IMMEDIATE — within 48 hours" : undefined),
  };
}

/* ---------- Confirmations to the person ---------- */

/**
 * Deliberately does NOT echo the person's message back.
 * Enquiries can contain health information and email addresses are
 * often shared within a household.
 */
export function enquiryConfirmation(name: string, isComplaint: boolean) {
  const body = `
${paragraph(`Hello ${name},`)}
${paragraph(
  isComplaint
    ? "We have received your complaint. Someone will acknowledge it within two business days and respond within 30 days."
    : "Thanks for getting in touch. We have your message and someone will reply within two business days.",
)}
${
  isComplaint
    ? paragraph(
        "You can also raise this with a regulator at any time, without going through us: the Aged Care Quality and Safety Commission on 1800 951 822, or the NDIS Quality and Safeguards Commission on 1800 035 544. Doing so will never affect the care you receive.",
      )
    : ""
}
${paragraph(`If it is urgent, please call us on ${site.phone}.`)}
<p style="margin:20px 0 0;padding:14px;background:#FBF1DC;border-radius:8px;font-size:14px">
If someone is at immediate risk, call <strong>000</strong>.</p>`;
  return {
    subject: isComplaint
      ? "We have received your complaint"
      : "We have received your message",
    html: shell("Thanks for contacting us", body),
  };
}

export function applicationConfirmation(firstName: string) {
  const body = `
${paragraph(`Hello ${firstName},`)}
${paragraph("Thanks for registering with us. Someone from our team will be in touch.")}
${paragraph("You do not need to send anything yet — we will ask for your CV and compliance documents when we contact you.")}
${paragraph(`If you have questions in the meantime, call us on ${site.phone}.`)}`;
  return { subject: "Your registration with Hidayah", html: shell("Registration received", body) };
}

export function referralConfirmation(referrerName: string) {
  const body = `
${paragraph(`Hello ${referrerName},`)}
${paragraph("Thanks for the referral. We will come back to you within two business days with a clear yes or no on capacity.")}
${paragraph("If we cannot take it, we will say so quickly rather than leave the person waiting, and we will point you elsewhere where we can.")}`;
  return { subject: "We have received your referral", html: shell("Referral received", body) };
}
