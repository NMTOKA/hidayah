import type { PageDoc } from "@/lib/content/types";

/**
 * Staffing cluster — the spine of the site.
 *
 * Audience: facility and care managers who carry the regulatory risk when
 * they engage agency staff.
 *
 * LICENSING: nothing here claims to currently provide labour hire services.
 * Advertising labour hire while unlicensed is a separate offence in Victoria
 * ($167,280 for a corporation), so copy describes capability and the footer
 * renders the honest licence status from site.labourHireLicence.
 */
export const staffingPages: PageDoc[] = [
  {
    slug: "staffing",
    title: "Aged care staffing",
    description:
      "Nurses, AINs and personal care workers for Victorian aged care. Credentialed before their first shift, matched to your residents, rostered back to the same facility.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "For facility and care managers",
        heading: "Staff who know your floor.",
        body:
          "We would rather cover fewer shifts well than spread thin and send strangers. Every worker is credentialed before placement, matched on more than availability, and rostered back where they have worked before.",
        primary: { href: "/contact", label: "Request staff" },
        secondary: { href: "/staffing/credentialing", label: "See our credentialing" },
      },
      {
        _type: "serviceGrid",
        id: "roles",
        heading: "Roles we supply",
        cards: [
          {
            audience: "Clinical",
            title: "Registered & Enrolled Nurses",
            href: "/staffing/nurses",
            description:
              "Assessment, care planning, medication management, wound care and clinical escalation.",
          },
          {
            audience: "Direct care",
            title: "AINs & personal care workers",
            href: "/staffing/care-staff",
            description:
              "Personal care, mobility and manual handling, meals, documentation and resident engagement.",
          },
          {
            audience: "Assurance",
            title: "How we credential",
            href: "/staffing/credentialing",
            description:
              "Verified at source before a first shift and tracked to expiry, with evidence you can put in front of an assessor.",
          },
        ],
      },
      {
        _type: "featureSplit",
        id: "arrangements",
        eyebrow: "How we work",
        heading: "Arrangements that suit how you actually roster.",
        body: "Most clients use more than one of these at once.",
        tone: "jade-tint",
        points: [
          "Ad-hoc shifts, including short notice",
          "Block bookings for planned leave and known gaps",
          "Ongoing cover for a defined roster line",
          "Temp-to-permanent, where you want to work with someone before you hire them",
          "Permanent recruitment",
          "A contact who answers outside business hours for genuine emergencies",
        ],
      },
      {
        _type: "featureSplit",
        id: "risk",
        eyebrow: "Why this matters to you",
        heading: "Our compliance becomes your compliance.",
        body:
          "When you engage agency staff, their conduct sits inside your obligations under the Aged Care Act 2024. That is a real risk to hand to a third party, so we make ours inspectable.",
        points: [
          "Current evidence for any worker we have placed, on request",
          "Same-day notification of any incident on our shift",
          "Written incident report within 24 hours",
          "Support for your reportable incident obligations to the Commission",
          "Summary compliance reporting across every worker placed with you",
          "Automatic suspension from rostering when a credential lapses",
        ],
        cta: { href: "/staffing/credentialing", label: "Read our credentialing standard" },
      },
      {
        _type: "faqAccordion",
        heading: "What managers ask us first",
        tone: "gold-tint",
        items: [
          {
            q: "How quickly can you fill a short-notice shift?",
            a: "It depends on the role and where you are. We will give you a straight answer when you call rather than accept the booking and hope — an unfilled shift you know about at 6am is a problem you can still solve.",
          },
          {
            q: "Will we get the same workers back?",
            a: "That is what we aim for, because continuity is most of what makes agency staffing work. We will be honest about how achievable it is for your location and shift pattern before you commit.",
          },
          {
            q: "Can you provide compliance evidence for an audit?",
            a: "Yes. Ask for any worker we have placed and we will provide current credentialing evidence in a form you can hand to an assessor, plus summary reporting across all workers placed with your organisation.",
          },
          {
            q: "What happens if something goes wrong on one of your shifts?",
            a: "You hear it from us the same day, with a written report within 24 hours. We would rather have an uncomfortable conversation early than have you find out at an audit.",
          },
          {
            q: "Are you licensed?",
            a: "Victorian labour hire licensing is administered by the Labour Hire Authority, and hosts are obliged to verify providers on its public register before engaging them. Our current status is shown in the footer of this site, and we will confirm it in writing on request.",
          },
        ],
      },
      {
        _type: "ctaBand",
        heading: "Tell us where your gaps are.",
        body:
          "Your setting, your roster pattern and where you are struggling. We will tell you honestly what we can cover in your area.",
        primaryLabel: "Request staff",
      },
    ],
  },

  {
    slug: "staffing/nurses",
    title: "Registered and Enrolled Nurses",
    description:
      "RNs and ENs for Victorian aged care — AHPRA verified at source, medication endorsement recorded, rostered back to the same facility.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Clinical staffing",
        heading: "Nurses, verified at source.",
        body:
          "AHPRA registration is checked against the register itself, not against a document someone emailed us, and re-checked for changes. A lapsed registration suspends a worker from rostering automatically.",
        primary: { href: "/contact", label: "Request nursing staff" },
      },
      {
        _type: "featureSplit",
        id: "scope",
        eyebrow: "What they cover",
        heading: "Clinical work in residential and community settings.",
        body:
          "Scope depends on registration and endorsement, and we will not place anyone outside theirs.",
        points: [
          "Assessment, care planning and clinical documentation",
          "Medication management and administration where endorsed",
          "Wound care and chronic disease management",
          "Clinical observations and appropriate escalation",
          "Supervising and supporting AINs and personal care workers",
          "Working within the strengthened Aged Care Quality Standards",
        ],
      },
      {
        _type: "featureSplit",
        id: "before",
        eyebrow: "Before a first shift",
        heading: "What is verified.",
        body: "Tracked to expiry, not just checked once at onboarding.",
        tone: "jade-tint",
        points: [
          "AHPRA registration verified at source and monitored for changes",
          "Medication endorsement recorded where held",
          "Police check or NDIS Worker Screening as the role requires",
          "Immunisation status current",
          "Manual handling, infection control and basic life support",
          "Dementia care, and elder abuse awareness with mandatory reporting obligations",
        ],
        cta: { href: "/staffing/credentialing", label: "Full credentialing standard" },
      },
      {
        _type: "ctaBand",
        heading: "Need nursing cover?",
        body: "Tell us the shift pattern and the setting. We will tell you honestly what we can sustain.",
        primaryLabel: "Request staff",
      },
    ],
  },

  {
    slug: "staffing/care-staff",
    title: "AINs, personal care and support workers",
    description:
      "Assistants in Nursing, personal care workers and support workers for Victorian aged care — screened, trained and matched to your residents.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Direct care staffing",
        heading: "The people your residents actually see.",
        body:
          "Care staff spend more time with your residents than anyone else in the building. Sending someone who has never met them, with no handover, is how small problems become incidents.",
        primary: { href: "/contact", label: "Request care staff" },
      },
      {
        _type: "featureSplit",
        id: "scope",
        eyebrow: "What they cover",
        heading: "Direct care and everything around it.",
        body: "In residential facilities, and in clients' homes for the providers we staff.",
        points: [
          "Personal care — showering, dressing, grooming, continence support",
          "Mobility support and safe manual handling",
          "Meal service, and support with eating and nutrition",
          "Documentation and reporting changes in a resident's condition",
          "Social engagement and activity support",
          "Escalating clinical concerns to the nurse in charge",
        ],
      },
      {
        _type: "featureSplit",
        id: "before",
        eyebrow: "Before a first shift",
        heading: "What is verified.",
        body: "Nobody is placed on the strength of a document they have promised to send later.",
        tone: "jade-tint",
        points: [
          "Certificate III in Individual Support, or actively working towards it",
          "Police check or NDIS Worker Screening as the role requires",
          "Immunisation status current",
          "Manual handling and infection prevention and control",
          "Dementia care",
          "Elder abuse awareness and mandatory reporting obligations",
        ],
        cta: { href: "/staffing/credentialing", label: "Full credentialing standard" },
      },
      {
        _type: "ctaBand",
        heading: "Need care staff?",
        body:
          "Tell us the setting and the shift pattern, and anything about your residents that should shape who we send.",
        primaryLabel: "Request staff",
      },
    ],
  },

  {
    slug: "staffing/credentialing",
    title: "How we credential",
    description:
      "What every Hidayah worker has completed before a first shift, how it is tracked to expiry, and the evidence we can produce for your audits.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Assurance",
        heading: "Verified before placement, tracked to expiry.",
        body:
          "Nobody is placed on the strength of a document they have promised to send later, and nothing is checked once and forgotten. When a credential lapses, the worker comes off rostering automatically.",
        primary: { href: "/contact", label: "Request our governance pack" },
      },
      {
        _type: "featureSplit",
        id: "identity",
        eyebrow: "Identity and eligibility",
        heading: "Checked at source.",
        body: "Against the issuing register where one exists — not against a scan.",
        points: [
          "AHPRA registration verified at source for RNs and ENs, and monitored for changes",
          "NDIS Worker Screening Check or police check, as the role requires",
          "Right to work in Australia verified",
          "Qualifications sighted and verified",
          "Reference checks completed before a first placement",
          "Immunisation status recorded and current",
        ],
      },
      {
        _type: "featureSplit",
        id: "training",
        eyebrow: "Mandatory training",
        heading: "Current before a first shift.",
        body:
          "Refreshed on schedule rather than at onboarding only. We pay workers for training time, which is why it actually gets done.",
        tone: "jade-tint",
        points: [
          "Manual handling",
          "Infection prevention and control",
          "Basic life support",
          "Medication management, for roles that require it",
          "Dementia care",
          "Elder abuse awareness and mandatory reporting obligations",
          "Cultural safety",
        ],
      },
      {
        _type: "featureSplit",
        id: "incidents",
        eyebrow: "When something goes wrong",
        heading: "You hear it from us, the same day.",
        body:
          "Incidents on our shift are reported to you on the day they occur, with a named contact and a written account.",
        points: [
          "Same-day notification to you of any incident on our shift",
          "Written incident report within 24 hours",
          "Support for your reportable incident obligations to the Aged Care Quality and Safety Commission",
          "Review of the worker's placement where appropriate",
          "Trend review, so a recurring problem is treated as a system issue rather than a series of one-offs",
        ],
      },
      {
        _type: "richText",
        id: "evidence",
        heading: "Evidence for your audits",
        paragraphs: [
          "You can request current compliance evidence for any worker we have placed with you, in a form you can put in front of an assessor.",
          "We can also provide summary reporting across all workers placed with your organisation — useful when you are preparing for a site audit and need to demonstrate that your agency workforce is in order.",
          "If we cannot evidence something, we will say so rather than produce a document that will not survive scrutiny.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Want the detail before you engage us?",
        body:
          "Ask for our governance pack — credentialing policy, incident procedure and a sample compliance report.",
      },
    ],
  },

  {
    slug: "staffing/culturally-matched-staff",
    title: "Culturally matched staff",
    description:
      "Workers matched to your residents' language, faith and gender preferences at the point of allocation — helping you meet Standard 1 on diversity.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Where we are genuinely different",
        heading: "Your CALD residents, properly supported.",
        body:
          "Diversity is your obligation under the strengthened Quality Standards, and it is hardest to meet at 3am with an agency worker who has never met the resident. This is the part of our workforce we have built deliberately.",
        primary: { href: "/contact", label: "Talk to us about your residents" },
      },
      {
        _type: "richText",
        id: "why",
        heading: "Why this is worth solving properly",
        paragraphs: [
          "When an older person is tired, unwell or living with dementia, the effort of explaining their own preferences to a stranger is not small. Being handed food they cannot eat, or being helped to shower by someone of the opposite gender, is not a minor inconvenience — for many residents it is genuinely distressing, and for their families it is the thing they remember.",
          "The strengthened Aged Care Quality Standards name diversity explicitly. Meeting it with permanent staff is one problem; meeting it with agency cover is a harder one, and it is usually where facilities are most exposed.",
          "This page is concrete rather than reassuring, because vague statements about cultural sensitivity are exactly what has failed families before.",
        ],
      },
      {
        _type: "featureSplit",
        id: "practice",
        eyebrow: "In practice",
        heading: "What we actually do at allocation.",
        body:
          "These are commitments, not aspirations. Where we cannot meet one in your area, we will tell you before you engage us.",
        tone: "gold-tint",
        points: [
          "Workers matched on language at the point of allocation, not on request",
          "Gender-matched personal care arranged as the default",
          "Halal food handling understood, including why separate utensils matter",
          "Staff who can support prayer and observance without needing to be told how",
          "Ramadan rostering that accounts for changed meal, medication and energy patterns",
          "Culturally aware support at end of life, coordinated with the family and their community",
          "Cultural safety training for every worker, not only new starters",
        ],
      },
      {
        _type: "richText",
        id: "languages",
        heading: "Languages our workers speak",
        tone: "jade-tint",
        paragraphs: [
          "Our team collectively speaks a number of community languages, including Arabic, Turkish, Urdu, Somali and Bengali.",
          "Which are available depends on the shift and the location, and we will be specific with you rather than quote an organisation-wide list. A provider can truthfully say its workforce speaks twenty languages and still have nobody available in your suburb on a Tuesday night.",
          "TODO before launch: replace this with the actual languages spoken across the current workforce, and keep it accurate as the team grows.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Tell us about your residents.",
        body:
          "Which languages, which observances, which preferences. We will tell you honestly what we can match in your area.",
        primaryLabel: "Request staff",
      },
    ],
  },
];
