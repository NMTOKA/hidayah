import { z } from "zod";

/** Australian postcode: four digits. */
const postcode = z.string().regex(/^\d{4}$/, "Enter a four-digit postcode");

/* Phone deliberately permissive — people write numbers with spaces,
   brackets, +61 and leading zeros, and rejecting a real number because
   of formatting is a worse failure than accepting an odd one. */
const phone = z
  .string()
  .trim()
  .min(8, "Enter a contact phone number")
  .max(20, "That phone number looks too long");

/* Values match the Postgres enquiry_kind enum and must not change without
   a migration. Only the labels are audience-facing. */
export const ENQUIRY_KINDS = [
  { value: "staffing", label: "We are a registered provider looking to subcontract" },
  { value: "aged_care", label: "Service delivery we no longer offer" },
  { value: "disability_ndis", label: "NDIS — participant, family or provider" },
  { value: "careers", label: "I'm looking for work" },
  { value: "complaint", label: "A complaint or concern" },
  { value: "accessibility", label: "A problem with this website" },
  { value: "general", label: "Something else" },
] as const;

/* What the contact form offers today.

   `aged_care` is retired. Hidayah repositioned to NDIS-only in Dec 2026 and
   no longer offers aged care delivery of any kind, so the option is hidden
   and its label never renders. The VALUE stays because it is a Postgres
   `enquiry_kind` enum member — dropping an enum value needs a migration, and
   there is nothing to gain from one. Do not re-enable it.

   `disability_ndis` was re-enabled in Oct 2026 when NDIS work began, and now
   covers participants and families as well as providers. */
const NOT_OFFERED: readonly string[] = ["aged_care"];
export const OFFERED_ENQUIRY_KINDS = ENQUIRY_KINDS.filter(
  (k) => !NOT_OFFERED.includes(k.value),
);

export const enquirySchema = z
  .object({
    kind: z.enum(ENQUIRY_KINDS.map((k) => k.value) as [string, ...string[]]),
    name: z.string().trim().min(2, "Enter your name").max(120),
    email: z.email("Enter a valid email address").max(200).or(z.literal("")),
    phone: phone.or(z.literal("")),
    postcode: postcode.or(z.literal("")),
    message: z.string().trim().min(10, "Tell us a little more").max(4000),
    // APP 3.3: sensitive information needs explicit consent, not implied.
    consent: z.literal(true, {
      error: "Please tick the box so we can use your information to help you",
    }),
    sourcePath: z.string().max(200).optional(),
    // Honeypot — a real person never fills this, a bot usually does.
    company: z.string().max(0).optional(),
  })
  .refine((d) => d.email !== "" || d.phone !== "", {
    error: "Give us either an email address or a phone number so we can reply",
    path: ["email"],
  });

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const applicationSchema = z.object({
  jobSlug: z.string().max(200).optional(),
  jobReference: z.string().max(60).optional(),
  firstName: z.string().trim().min(1, "Enter your first name").max(80),
  lastName: z.string().trim().min(1, "Enter your last name").max(80),
  email: z.email("Enter a valid email address").max(200),
  phone,
  postcode: postcode.or(z.literal("")),
  state: z.string().max(4).optional(),
  profession: z.string().max(120).optional(),
  rightToWork: z.coerce.boolean().optional(),
  languages: z.string().max(300).optional(),
  message: z.string().max(3000).optional(),
  consent: z.literal(true, {
    error: "Please tick the box so we can consider your application",
  }),
  company: z.string().max(0).optional(),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;

export const referralSchema = z.object({
  referrerName: z.string().trim().min(2, "Enter your name").max(120),
  referrerOrg: z.string().max(160).optional(),
  referrerEmail: z.email("Enter a valid email address").max(200),
  referrerPhone: phone.or(z.literal("")),
  clientInitials: z.string().trim().max(8).optional(),
  clientPostcode: postcode.or(z.literal("")),
  serviceNeeded: z.string().trim().min(3, "Tell us what support is needed").max(400),
  fundingType: z.string().max(80).optional(),
  urgency: z.string().max(80).optional(),
  notes: z.string().max(3000).optional(),
  /* We collect initials and postcode only, not a full identity, until
     the person has consented and become a client. */
  consentObtained: z.literal(true, {
    error: "Please confirm the person has agreed to this referral",
  }),
  company: z.string().max(0).optional(),
});

export type ReferralInput = z.infer<typeof referralSchema>;
