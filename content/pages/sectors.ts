import type { PageDoc } from "@/lib/content/types";

/**
 * Partners cluster — the people who bring us participants.
 *
 * Two audiences, deliberately distinct:
 *  - Registered NDIS providers who subcontract delivery to us.
 *  - Support coordinators and plan managers who need a delivery partner for
 *    a self- or plan-managed participant, where no subcontract is involved
 *    and the participant engages us directly.
 *
 * Dec 2026: Hidayah repositioned to NDIS-only. The former
 * `sectors/home-care-providers` page (Support at Home and CHSP providers)
 * was rewritten into the support coordinators page below, and the parked
 * `sectors/residential-aged-care` page was deleted outright — residential
 * aged care has no NDIS equivalent we could deliver, so there was nothing
 * honest to rewrite it into. Both old URLs redirect; see next.config.ts.
 *
 * These are not markets we sell into. Each is a route by which a
 * participant reaches us, and each carries different obligations.
 *
 * Regulatory facts, verified to Dec 2026:
 *  - Supports are capped by the NDIS Pricing Arrangements and Price Limits,
 *    republished by the NDIA each year. Re-check before quoting a figure.
 *  - The NDIS Code of Conduct applies to registered and unregistered
 *    providers alike, and to every worker.
 *  - NDIA-managed plans require a registered provider. Self- and
 *    plan-managed participants may engage an unregistered provider.
 *  - Since 1 July 2026 supported independent living requires registration
 *    regardless of plan management.
 */
export const sectorPages: PageDoc[] = [
  {
    slug: "sectors",
    title: "Who we partner with",
    description:
      "Hidayah delivers NDIS supports on behalf of registered providers in Melbourne's north, and directly for self- and plan-managed participants referred by support coordinators.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Our partners",
        heading: "Two ways a participant reaches us.",
        body:
          "A registered provider may subcontract delivery to us, keeping the registration, the funding and the participant relationship. Or a support coordinator may refer a self- or plan-managed participant who engages us directly. The obligations differ, so we treat them as different relationships rather than one pipeline.",
        primary: { href: "/contact", label: "Discuss a partnership" },
        secondary: {
          href: "/services/how-we-work-together",
          label: "How the arrangement works",
        },
      },
      {
        _type: "serviceGrid",
        id: "partners",
        heading: "Who we work with",
        cards: [
          {
            audience: "Registered providers",
            title: "Disability providers",
            href: "/sectors/disability-providers",
            description:
              "NDIS providers subcontracting household tasks, personal care and community access.",
          },
          {
            audience: "Coordinators",
            title: "Support coordinators & plan managers",
            href: "/sectors/support-coordinators",
            description:
              "Finding a delivery partner for a self- or plan-managed participant.",
          },
        ],
      },
      {
        _type: "ctaBand",
        heading: "Not sure we fit your model?",
        body:
          "Tell us what you deliver and where. We will tell you honestly whether working with us makes sense.",
        primaryLabel: "Discuss a partnership",
      },
    ],
  },

  {
    slug: "sectors/disability-providers",
    title: "For disability providers",
    description:
      "Screened disability support workers delivering household tasks, personal care and community access on behalf of NDIS providers in Melbourne's north.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "NDIS providers",
        heading: "Matched to the participant, not just the roster.",
        body:
          "A poor match does not just make a shift awkward — it can escalate into an incident you then have to report. We take matching as seriously as availability, and we tell you before a visit is at risk rather than after it is missed.",
        primary: { href: "/contact", label: "Discuss a partnership" },
      },
      {
        _type: "featureSplit",
        id: "settings",
        eyebrow: "What we deliver",
        heading: "Supports we can take on today.",
        body:
          "Coverage varies by suburb — ask us about your specific area, and we will tell you honestly whether we can cover it consistently.",
        points: [
          "Household tasks — cleaning, laundry, linen, keeping a home safe to use",
          "Personal care — showering, dressing, grooming, mobility support",
          "Community access, social participation and getting to appointments",
          "In-home disability support during the day",
          "Workers will be matched on language, faith and gender preference",
        ],
      },
      {
        /* Stated plainly rather than buried. A provider that discovers the
           limit after subcontracting has a compliance problem, and we have
           lost the relationship. Remove this block when the Commission
           grants registration — see `site.ndisRegistration`. */
        _type: "richText",
        id: "registration",
        heading: "What we cannot take on yet",
        tone: "warm",
        paragraphs: [
          "Our NDIS registration application is with the Quality and Safeguards Commission and has not been granted. We will not claim otherwise, and you can check the register yourself.",
          "That rules out supported independent living. Since 1 July 2026 SIL requires registration regardless of how a participant\u2019s plan is managed, and the transition pathway applies only to providers already delivering it before that date \u2014 which we were not. If a subcontractor offers you SIL without registration, that is worth a second look.",
          "It also means we do not take on specialist disability accommodation, behaviour support, or anything involving restrictive practices. Everything above we can deliver now, under subcontract to you or directly with self- and plan-managed participants.",
        ],
      },
      {
        /* The oversight answer, because this is the first thing a quality
           manager asks and the thing most subcontractors answer with a
           policy document instead of a register. Keep in step with the
           registers listed on /about/quality-and-safety. */
        _type: "featureSplit",
        id: "oversight",
        eyebrow: "Your accountability, not ours",
        heading: "Evidence you can hand to an auditor.",
        body:
          "Subcontracting delivery does not move your accountability. The supports are still delivered against your registration, so you need to be able to answer questions about specific people — not be reassured in general terms.",
        tone: "sand",
        points: [
          "A named worker's screening and training evidence, produced on request",
          "Expiry dates tracked, so a lapse is caught before a shift, not after",
          "Incidents notified the same day, with a written report inside 24 hours",
          "Registers you can inspect rather than a policy document",
          "An early call when we cannot deliver, while you still have options",
        ],
      },
      {
        _type: "featureSplit",
        id: "screening",
        eyebrow: "Before delivery",
        heading: "Screening and training.",
        body: "Verified before a first shift and tracked to expiry.",
        tone: "tint",
        points: [
          "NDIS Worker Screening Check, verified and monitored",
          "Working with Children Check where a participant is under 18",
          "NDIS Worker Orientation Module completed",
          "First aid and CPR, current and tracked to expiry",
          "Understanding of the NDIS Code of Conduct",
          "Positive behaviour support awareness",
          "Restrictive practices — what they are and the obligations around them",
          "Manual handling and infection control",
          "Incident reporting obligations under the NDIS Commission",
        ],
        cta: { href: "/services/compliance", label: "How we evidence compliance" },
      },
      {
        _type: "ctaBand",
        heading: "Need delivery capacity for your participants?",
        body:
          "Tell us the supports, the suburbs and the pattern. We will be straight with you about what we can deliver consistently, and about what we cannot.",
        primaryLabel: "Discuss a partnership",
      },
    ],
  },

  {
    /* Rewritten Dec 2026 from the former Support at Home / CHSP provider
       page. The audience changed, not just the terminology: a coordinator
       refers rather than subcontracts, so the participant engages us
       directly and there is no provider standing between us and them. That
       is a different conversation, and the page should stay a different
       page rather than drifting into a copy of /sectors/disability-providers. */
    slug: "sectors/support-coordinators",
    title: "For support coordinators and plan managers",
    description:
      "A delivery partner for self- and plan-managed NDIS participants in Melbourne's north. Honest coverage, workers matched on language and gender, and a straight answer before you commit a participant. First workers start January 2027.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Support coordinators and plan managers",
        heading: "You are putting your judgement on the line, not just a referral.",
        body:
          "When you recommend a provider, the participant hears it as your assessment of them. A provider who cannot consistently staff the support costs you that trust, not just a service. So we would rather tell you no at the first conversation than take a participant we cannot hold.",
        primary: { href: "/contact", label: "Refer a participant" },
      },
      {
        _type: "richText",
        id: "fit",
        heading: "Where we fit, and where we do not",
        paragraphs: [
          "We work with self-managed and plan-managed participants directly. Neither requires us to be a registered provider, and the NDIS Code of Conduct applies to us and to every one of our workers either way.",
          "If a participant's plan is NDIA-managed, they need a registered provider, and our registration application has not been granted. We will tell a participant that plainly rather than take a referral we cannot lawfully serve. We may still be delivering their supports on behalf of a registered provider they already use \u2014 it is worth asking.",
          "We charge within the NDIS Pricing Arrangements and Price Limits. We will never charge above the limit for a support, and the rates go in writing before anything starts, so a plan manager is not reconciling surprises.",
        ],
      },
      {
        _type: "featureSplit",
        id: "supports",
        eyebrow: "What we deliver",
        heading: "Three supports, done properly.",
        body:
          "We would rather do a narrow range consistently than a wide one unreliably. If a participant needs something outside this, we will say so and suggest where to look.",
        tone: "tint",
        points: [
          "Household tasks \u2014 cleaning, laundry, linen, keeping a home safe to use",
          "Personal care \u2014 showering, dressing, grooming, mobility support",
          "Community access, social participation and getting to appointments",
          "Workers will be matched on language, faith and gender preference at allocation",
          "The same worker back to the same participant wherever we can manage it",
        ],
      },
      {
        _type: "featureSplit",
        id: "referring",
        eyebrow: "What we need from you",
        heading: "What makes a referral work.",
        body:
          "The more concrete the brief, the faster we can tell you yes or no \u2014 and the less likely a participant is moved twice.",
        points: [
          "The suburb, so we can answer honestly on coverage rather than hopefully",
          "The pattern \u2014 which days, what times, how long each visit",
          "Any language, gender or observance preference, before allocation",
          "How the plan is managed, so we know whether we can serve it at all",
          "Anything a worker needs to know before the first visit",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Have a participant who needs support?",
        body:
          "Tell us the suburb and the pattern. You will get a straight answer at the first conversation, including when the answer is no.",
        primaryLabel: "Refer a participant",
      },
    ],
  },
];
