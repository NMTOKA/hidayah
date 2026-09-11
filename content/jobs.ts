import type { Job } from "@/lib/content/types";

/**
 * Published vacancies. Empty on purpose.
 *
 * `/careers/jobs` renders an honest empty state from this, and
 * `app/sitemap.ts` and the JobPosting structured data both derive from it,
 * so nothing advertises a role that does not exist.
 *
 * When Sanity is provisioned this becomes a `job` document type; the shape
 * in `draftJobs` below matches that schema exactly.
 */
export const jobs: Job[] = [];

/**
 * Example roles — NOT PUBLISHED.
 *
 * Held out of `jobs` deliberately. These six were written to build and test
 * the board, the filters and the JobPosting structured data. They are not
 * real openings: the reference numbers, pay ranges and posted dates were all
 * invented, and the site is publicly reachable, so leaving them published
 * invited real applications for jobs that do not exist — and fed invented
 * salaries to Google Jobs.
 *
 * To publish a real vacancy: copy the closest example into `jobs`, then
 * replace every field with the real one — especially `salary`, `reference`
 * and `postedAt` — and drop that slug's redirect from `next.config.ts`.
 */
export const draftJobs: Job[] = [
  {
    slug: "registered-nurse-aged-care-melbourne-north",
    title: "Registered Nurse — Aged Care",
    classification: "Nursing",
    basis: "Part time",
    state: "VIC",
    suburb: "Melbourne North",
    salary: "$45 – $55 per hour + super",
    summary:
      "Clinical care in residential aged care across Melbourne's north, on a rostered part-time line rather than ad-hoc shifts.",
    responsibilities: [
      "Assessment, care planning and clinical documentation",
      "Medication management and administration",
      "Wound care and chronic disease management",
      "Supervising and supporting AINs and personal care workers",
      "Working within the strengthened Aged Care Quality Standards",
    ],
    requirements: [
      "Current AHPRA registration as a Registered Nurse",
      "Experience in aged care or a willingness to learn it properly",
      "NDIS Worker Screening Check or police check",
      "Current immunisation status",
      "Arabic, Turkish or Urdu highly regarded but not required",
    ],
    reference: "HID-RN-001",
    postedAt: "2026-09-01",
    featured: true,
  },
  {
    slug: "aged-care-support-worker-melbourne-north",
    title: "Aged Care Support Worker",
    classification: "Aged care & support work",
    basis: "Casual",
    state: "VIC",
    suburb: "Melbourne North",
    salary: "$34 – $40 per hour + super",
    summary:
      "In-home support for older people across Melbourne's northern suburbs. Travel between clients is paid.",
    responsibilities: [
      "Personal care — showering, dressing, grooming",
      "Domestic assistance and meal preparation",
      "Transport to appointments and social activities",
      "Social support and companionship",
      "Accurate reporting of any change in a client's condition",
    ],
    requirements: [
      "Certificate III in Individual Support, or working towards it",
      "Driver's licence and a reliable vehicle",
      "NDIS Worker Screening Check or police check",
      "Community languages highly regarded",
    ],
    reference: "HID-ACSW-002",
    postedAt: "2026-09-03",
    featured: true,
  },
  {
    slug: "disability-support-worker-sil-geelong",
    title: "Disability Support Worker — SIL",
    classification: "Disability support",
    basis: "Casual",
    state: "VIC",
    suburb: "Geelong",
    salary: "$36 – $44 per hour + penalties",
    summary:
      "Supported independent living house in Geelong. Mix of day, evening and sleepover shifts.",
    responsibilities: [
      "Daily living support and personal care",
      "Community access and social participation",
      "Supporting participants towards their plan goals",
      "Accurate progress notes and incident reporting",
      "Working within positive behaviour support plans",
    ],
    requirements: [
      "NDIS Worker Screening Check",
      "NDIS Worker Orientation Module completed",
      "Experience in SIL or a similar setting",
      "Driver's licence",
    ],
    reference: "HID-DSW-003",
    postedAt: "2026-08-28",
  },
  {
    slug: "enrolled-nurse-ballarat",
    title: "Enrolled Nurse",
    classification: "Nursing",
    basis: "Casual",
    state: "VIC",
    suburb: "Ballarat",
    salary: "$38 – $46 per hour + penalties",
    summary:
      "Shifts we deliver across residential aged care sites in Ballarat and surrounds.",
    responsibilities: [
      "Delivering nursing care within your scope of practice",
      "Medication administration where endorsed",
      "Clinical observations and documentation",
      "Escalating clinical concerns appropriately",
    ],
    requirements: [
      "Current AHPRA registration as an Enrolled Nurse",
      "Medication endorsement preferred",
      "Police check and current immunisations",
    ],
    reference: "HID-EN-004",
    postedAt: "2026-08-25",
  },
  {
    slug: "occupational-therapist-bendigo",
    title: "Occupational Therapist",
    classification: "Allied health",
    basis: "Full time",
    state: "VIC",
    suburb: "Bendigo",
    salary: "$95,000 – $115,000 + super",
    summary:
      "Community-based OT across aged care and NDIS clients in Bendigo and central Victoria.",
    responsibilities: [
      "Functional assessments in clients' homes",
      "Home modification and assistive technology recommendations",
      "Falls prevention assessment and intervention",
      "Report writing for funding applications",
    ],
    requirements: [
      "AHPRA registration as an Occupational Therapist",
      "Experience in community, aged care or NDIS settings",
      "Driver's licence and reliable vehicle",
    ],
    reference: "HID-OT-005",
    postedAt: "2026-08-20",
  },
  {
    slug: "rostering-coordinator-craigieburn",
    title: "Rostering Coordinator",
    classification: "Corporate",
    basis: "Full time",
    state: "VIC",
    suburb: "Craigieburn",
    salary: "$70,000 – $80,000 + super",
    summary:
      "Building and maintaining rosters across our aged care and disability workforce, and being the voice on the phone when a shift falls over.",
    responsibilities: [
      "Building rosters and filling short-notice vacancies",
      "Matching workers to clients on skills, language and gender preference",
      "Maintaining compliance records and flagging expiring credentials",
      "Being a genuinely useful contact for our workers",
    ],
    requirements: [
      "Rostering or scheduling experience, ideally in care or healthcare",
      "Calm under pressure and good with people",
      "Strong attention to detail with compliance records",
    ],
    reference: "HID-ROST-006",
    postedAt: "2026-09-05",
  },
];
