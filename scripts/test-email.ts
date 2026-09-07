/**
 * Verifies Resend configuration end to end.
 *
 *   npx tsx scripts/test-email.ts you@example.com
 *   npm run email:test -- you@example.com
 *
 * Sends one of each notification and confirmation template so you can
 * see exactly what staff and applicants receive. Reports precisely what
 * is misconfigured rather than failing silently — which is the whole
 * risk with transactional email.
 */
import { Resend } from "resend";
import {
  enquiryNotification,
  enquiryConfirmation,
  applicationNotification,
  referralNotification,
} from "../lib/email/templates";

const to = process.argv[2];
const key = process.env.RESEND_API_KEY;
const from = process.env.RESEND_FROM;

function fail(msg: string, hint?: string): never {
  console.error(`\n✗ ${msg}`);
  if (hint) console.error(`  ${hint}`);
  process.exit(1);
}

if (!to) {
  fail(
    "No recipient given.",
    "Usage: npm run email:test -- you@example.com",
  );
}
if (!key) {
  fail(
    "RESEND_API_KEY is not set in .env.local.",
    "Create one at resend.com/api-keys (needs 'Sending access').",
  );
}
if (!from) {
  fail(
    "RESEND_FROM is not set in .env.local.",
    "Before your domain is verified, use: RESEND_FROM=\"Hidayah <onboarding@resend.dev>\"\n" +
      "  Note: the resend.dev sender can only deliver to your own Resend account email.",
  );
}

const resend = new Resend(key);

/* Realistic sample data, clearly marked as a test so nobody actions it. */
const samples = [
  {
    label: "Enquiry notification (aged care)",
    ...enquiryNotification({
      kind: "aged_care",
      kindLabel: "Aged care for myself or a family member",
      name: "[TEST] Fatima Rahman",
      email: "fatima@example.com",
      phone: "0400 000 000",
      postcode: "2145",
      message:
        "This is a TEST from scripts/test-email.ts — no action needed.\n\n" +
        "Mum is 82 and has been managing but she had a fall last month. " +
        "We need help with showering and someone to do the shopping.",
      id: "test-0000",
    }),
  },
  {
    label: "Enquiry notification (COMPLAINT — check the red banner)",
    ...enquiryNotification({
      kind: "complaint",
      kindLabel: "A complaint or concern",
      name: "[TEST] Complainant",
      email: "complaint@example.com",
      message: "This is a TEST — no action needed. Checking the complaint banner renders.",
      id: "test-0001",
    }),
  },
  {
    label: "Enquiry confirmation (what the person receives)",
    ...enquiryConfirmation("[TEST] Fatima", false),
  },
  {
    label: "Application notification",
    ...applicationNotification({
      firstName: "[TEST]",
      lastName: "Applicant",
      email: "applicant@example.com",
      phone: "0400 000 000",
      postcode: "3000",
      state: "VIC",
      profession: "Registered Nurse",
      languages: "Arabic, Turkish",
      message: "This is a TEST — no action needed.",
      jobSlug: "registered-nurse-aged-care-western-sydney",
      id: "test-0002",
    }),
  },
  {
    label: "Referral notification (URGENT — check the banner)",
    ...referralNotification({
      referrerName: "[TEST] Dr Referrer",
      referrerOrg: "Example Medical Centre",
      referrerEmail: "referrer@example.com",
      referrerPhone: "0400 000 000",
      clientInitials: "AB",
      clientPostcode: "2000",
      serviceNeeded: "Daily personal care",
      fundingType: "Support at Home",
      urgency: "Immediate",
      notes: "This is a TEST — no action needed.",
      id: "test-0003",
    }),
  },
];

async function main() {
  console.log(`\nSending ${samples.length} test emails`);
  console.log(`  from: ${from}`);
  console.log(`  to:   ${to}\n`);

  let sent = 0;
  for (const s of samples) {
    try {
      const { error } = await resend.emails.send({
        from: from!,
        to: to!,
        subject: s.subject,
        html: s.html,
      });
      if (error) {
        console.error(`  ✗ ${s.label}\n      ${error.message}`);
      } else {
        console.log(`  ✓ ${s.label}`);
        sent++;
      }
    } catch (err) {
      console.error(
        `  ✗ ${s.label}\n      ${err instanceof Error ? err.message : err}`,
      );
    }
  }

  console.log(`\n${sent}/${samples.length} sent.`);

  if (sent === 0) {
    console.error(
      "\nNothing sent. The usual causes:\n" +
        "  - The API key is wrong, or lacks sending access.\n" +
        "  - RESEND_FROM uses a domain that is not verified in Resend.\n" +
        "  - You are on onboarding@resend.dev, which can only deliver to\n" +
        "    the email address on your own Resend account.",
    );
    process.exit(1);
  }

  // Routing is separate from sending — a working key with no inbox set
  // still means nobody is notified when a real form is submitted.
  const inbox = process.env.ENQUIRY_TO_EMAIL;
  if (!inbox) {
    console.warn(
      "\n⚠ ENQUIRY_TO_EMAIL is not set. Sending works, but real form\n" +
        "  submissions will still reach nobody. Set it before launch.",
    );
  } else {
    console.log(`\nForm submissions will be routed to: ${inbox}`);
    const perStream = [
      ["INBOX_AGED_CARE", "aged care"],
      ["INBOX_NDIS", "NDIS"],
      ["INBOX_STAFFING", "staffing"],
      ["INBOX_CAREERS", "careers"],
      ["INBOX_REFERRALS", "referrals"],
      ["INBOX_COMPLAINTS", "complaints"],
    ] as const;
    for (const [k, label] of perStream) {
      if (process.env[k]) console.log(`  ${label}: ${process.env[k]}`);
    }
    if (!process.env.INBOX_COMPLAINTS) {
      console.warn(
        "\n⚠ INBOX_COMPLAINTS is not set, so complaints go to the general\n" +
          "  inbox. They carry regulatory timeframes — route them to someone\n" +
          "  accountable.",
      );
    }
  }
}

main().catch((err) => {
  console.error("\nFailed:", err.message ?? err);
  process.exit(1);
});
