import type { PageDoc } from "@/lib/content/types";

/**
 * Homepage — for registered aged care providers.
 *
 * The reader is a manager at a registered provider weighing up whether
 * to subcontract delivery to us. Their real question is not "can you
 * fill a gap" but "if I subcontract to you, am I taking on a compliance
 * problem" — because under the Aged Care Act 2024 our workers count as
 * theirs and they must evidence oversight to the Commission.
 *
 * The band under the hero carries process commitments rather than
 * statistics. See the note on that block before changing it.
 */
export const homePage: PageDoc = {
  slug: "",
  title: "Hidayah Care Australia — Guided by care",
  description:
    "We deliver personal care and nursing on behalf of registered aged care providers across Victoria, as an associated provider under the Aged Care Act 2024.",
  blocks: [
    {
      _type: "hero",
      eyebrow: "Associated provider · Victoria",
      heading: "Capacity you can account for.",
      body:
        "We deliver funded aged care services on your behalf, under a written subcontract, using our own workers under our own supervision. You keep the registration, the funding and the client relationship. We make sure the delivery never becomes a compliance problem for you.",
      primary: { href: "/contact", label: "Discuss a partnership" },
      secondary: {
        href: "/services/how-we-work-together",
        label: "How the arrangement works",
      },
    },
    {
      /* Not headcount or client volume. A company registered in August 2026
         has no impressive numbers, and a thin figure a provider can check is
         worse than none. These are process commitments — true from day one,
         and precisely what a provider assessing subcontracting risk asks
         about. Replace only with something equally verifiable. */
      _type: "statBand",
      stats: [
        {
          value: "Verified at source",
          label: "AHPRA and screening checks completed before any delivery",
        },
        {
          value: "Same day",
          label: "Incident notification, with a written report within 24 hours",
        },
        {
          value: "On request",
          label: "Audit-ready compliance evidence for any worker, any time",
        },
        {
          value: "In writing",
          label: "Scope and obligations agreed before delivery begins",
        },
      ],
    },
    {
      _type: "serviceGrid",
      id: "what",
      heading: "What we deliver",
      intro:
        "Services on the Aged Care Service List, delivered to your clients in their homes and in residential settings.",
      cards: [
        {
          audience: "Direct care",
          title: "Personal care & daily living",
          href: "/services/personal-care",
          description:
            "Showering, dressing, continence support, mobility, meals, domestic assistance and social support.",
        },
        {
          audience: "Clinical",
          title: "Nursing services",
          href: "/services/nursing",
          description:
            "Wound care, medication management, assessment and escalation, delivered by our Registered and Enrolled Nurses.",
        },
        {
          audience: "Where we differ",
          title: "Culturally responsive care",
          href: "/services/culturally-responsive-care",
          description:
            "Workers matched to your clients' language, faith and gender preferences — helping you evidence Standard 1.",
        },
      ],
    },
    {
      _type: "featureSplit",
      id: "accountability",
      eyebrow: "The thing you are actually weighing up",
      heading: "You stay accountable. We make that safe.",
      body:
        "Under the Aged Care Act 2024 our workers are treated as your workers, and you cannot contract out your responsibility. That is a real risk to hand to a subcontractor — so rather than ask you to take it on trust, we make ours inspectable.",
      points: [
        "Worker screening evidence you can produce for the Commission",
        "Aged Care Code of Conduct training completed and recorded",
        "Incident reporting that reaches you the same day, in writing within 24 hours",
        "Audit-ready records for everyone delivering your services",
        "Support for your obligation to notify the Commission of us",
        "A written agreement that allocates compliance obligations explicitly",
      ],
      cta: { href: "/services/compliance", label: "How we evidence compliance" },
    },
    {
      _type: "featureSplit",
      id: "cultural",
      eyebrow: "Where we are genuinely different",
      heading: "Your CALD clients, properly supported.",
      body:
        "Standard 1 makes diversity your obligation, and it is hardest to evidence for clients whose language or faith your own workforce cannot match. This is the part of our workforce we built deliberately.",
      tone: "gold-tint",
      /* ⚠️ The languages named in the first point are UNVERIFIED against the
         current workforce. Same list appears on
         /services/culturally-responsive-care. Confirm or cut before launch. */
      points: [
        "Workers who speak your clients' languages — Arabic, Turkish, Urdu, Somali, Bengali and more",
        "Gender-matched personal care arranged at allocation, not on request",
        "Halal food handling understood, including why separate utensils matter",
        "Workers who can support prayer and observance without being told how",
        "Care adjusted for Ramadan — meal, medication and energy patterns change",
        "Culturally aware support at end of life, where families are most exposed",
      ],
      cta: {
        href: "/services/culturally-responsive-care",
        label: "How cultural matching works",
      },
    },
    {
      _type: "stepProcess",
      heading: "How a partnership starts",
      intro:
        "No portal to learn and no account manager you never reach. Tell us what you need delivered; we tell you honestly whether we can.",
      steps: [
        {
          title: "Scope conversation",
          body: "Which services, which regions, what volume, and any client needs that should shape who delivers them.",
        },
        {
          title: "An honest capacity answer",
          body: "Including when it is no. A subcontractor who accepts scope they cannot deliver creates a worse problem than an unfilled one.",
        },
        {
          title: "Written agreement",
          body: "Scope, responsibilities, screening, reporting and escalation — allocated explicitly rather than assumed.",
        },
        {
          title: "Delivery and oversight",
          body: "Services delivered, records kept current, incidents reported the same day, evidence available whenever you ask.",
        },
      ],
    },
    {
      _type: "ctaBand",
      heading: "Considering subcontracting some delivery?",
      body:
        "Tell us the service type, the region and the volume. We will tell you honestly what we can deliver — including when the answer is no.",
      primaryLabel: "Discuss a partnership",
    },
  ],
};
