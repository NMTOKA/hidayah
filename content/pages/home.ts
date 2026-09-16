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
    "We deliver domestic assistance to older people on behalf of registered aged care providers in Melbourne's north, as an associated provider under the Aged Care Act 2024.",
  blocks: [
    {
      _type: "hero",
      eyebrow: "Domestic assistance · Associated provider",
      heading: "Domestic assistance you can account for.",
      body:
        "We deliver domestic assistance to your clients on your behalf, under a written subcontract, using our own workers under our own supervision. You keep the registration, the funding and the client relationship. We make sure the delivery never becomes a compliance problem for you.",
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
          label: "Worker screening completed before anyone enters a client's home",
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
        "One service, done properly: domestic assistance for older people living in their own homes.",
      cards: [
        {
          audience: "Our service",
          title: "Domestic assistance",
          href: "/services/domestic-assistance",
          description:
            "Cleaning, laundry, changing linen and keeping the home safe — by a consistent worker who notices when something changes.",
        },
        {
          audience: "Who we work with",
          title: "Home care providers",
          href: "/sectors/home-care-providers",
          description:
            "Support at Home and CHSP providers with clients waiting on domestic assistance.",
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
        "Standard 1 makes diversity your obligation, and it is hardest to evidence for clients whose language or faith your own workforce cannot match. Letting someone into your home every week is personal. This is the part of our service we built deliberately.",
      tone: "gold-tint",
      /* ⚠️ The languages named in the first point are UNVERIFIED against the
         current workforce. Same list appears on
         /services/culturally-responsive-care. Confirm or cut before launch. */
      points: [
        "Workers who speak your clients' languages — Arabic, Turkish, Urdu, Somali, Bengali and more",
        "A worker of the gender the household prefers, arranged at allocation",
        "Halal kitchens respected, including separate utensils and cleaning cloths",
        "Shoes off at the door, and household customs followed without being asked",
        "Prayer spaces and religious objects handled with care, or left alone",
        "Visits scheduled around prayer times and Ramadan",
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
          body: "Which suburbs, how many visits, and any client needs that should shape who delivers them.",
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
      heading: "Clients waiting on domestic assistance?",
      body:
        "Tell us the suburbs and the number of visits. We will tell you honestly what we can deliver — including when the answer is no.",
      primaryLabel: "Discuss a partnership",
    },
  ],
};
