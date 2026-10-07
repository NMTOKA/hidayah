import type { PageDoc } from "@/lib/content/types";

/**
 * Partners cluster — the registered providers we deliver on behalf of.
 *
 * Published: home care providers only. Domestic assistance is a Support at
 * Home and CHSP service, so that is who we partner with today. The overview,
 * residential and disability pages are parked in `draftSectorPages` below.
 *
 * These are not markets we sell into. Each is a type of
 * registered provider that may subcontract delivery to us as an
 * associated provider under the Aged Care Act 2024.
 *
 * The Support at Home / CHSP knowledge here is deliberate: showing we
 * understand a provider's funding pressures is what distinguishes a
 * credible delivery partner from a vendor with a rate card.
 *
 * Regulatory facts, verified September 2026:
 *  - Support at Home replaced Home Care Packages and STRC on 1 Nov 2025
 *  - Eight classification levels; quarterly budgets, not annual
 *  - Clinical care fully government funded
 *  - Price caps were due 1 July 2026 but were deferred in May 2026 with no
 *    new date (Aged Care Insite, May 2026). Providers set their own prices;
 *    IHACPA publishes advisory pricing only. Re-check before relying on it.
 *  - Personal care fully government funded, no co-contribution, from 1 Oct 2026
 *  - Aged Care Act 2024 and the seven strengthened Quality Standards from 1 Nov 2025
 */
export const sectorPages: PageDoc[] = [
  {
    slug: "sectors/home-care-providers",
    title: "For home care providers",
    description:
      "Domestic assistance for Support at Home and CHSP providers in Melbourne's north. We understand quarterly budgets, pricing pressure and client contributions.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Support at Home and CHSP providers",
        heading: "We know what your funding actually allows.",
        body:
          "Since November 2025 you have been running quarterly budgets instead of annual ones, with personal care fully government funded from 1 October 2026 and price caps deferred rather than gone. A delivery partner who does not understand that will quote you rates your funding cannot carry.",
        primary: { href: "/contact", label: "Discuss a partnership" },
      },
      {
        _type: "richText",
        id: "context",
        heading: "What changed, and why it affects delivery",
        paragraphs: [
          "Support at Home replaced Home Care Packages and the Short-Term Restorative Care Programme on 1 November 2025. Eight classification levels replaced four, so funding tracks assessed need much more closely — and your delivery mix has to follow it more closely too.",
          "Budgets are released quarterly rather than annually. That shortens the planning horizon: you cannot smooth a delivery shortfall across a year the way you once could, and an unmet quarter is harder to recover from.",
          "Clinical care is fully government funded, and from 1 October 2026 personal care is too, with no co-contribution. Price caps were due on 1 July 2026 but were deferred in May 2026, and no new date has been set — so you set your own prices for now, under close scrutiny, and caps may still be introduced. The question has moved from what you can charge to what you can deliver reliably at a price you can defend.",
          /* Verify against health.gov.au before launch: domestic assistance
             sits in the everyday living category, which carries the highest
             client contribution rates under Support at Home. */
          "Domestic assistance sits in the everyday living category, where clients contribute the most towards the cost. Clients paying more of their own money notice a missed, late or rushed visit — and they tell you, not us.",
          "We price against that reality rather than a rate card written for a different funding model.",
        ],
      },
      {
        _type: "featureSplit",
        id: "supply",
        eyebrow: "What we deliver",
        heading: "Domestic assistance, delivered to your clients in their homes.",
        body:
          "Under your service agreement with them, and our subcontract with you. Working alone in someone's home is not the same as facility work, and our workers are prepared for it.",
        tone: "jade-tint",
        cta: { href: "/services/domestic-assistance", label: "About the service" },
        points: [
          "General house cleaning — kitchens, bathrooms, floors and vacuuming",
          "Laundry, ironing and changing bed linen",
          "Tidying to keep walkways clear and reduce trip hazards",
          "Unaccompanied shopping, where it is part of the client's plan",
          "Changes in a client's wellbeing or home safety reported to you",
        ],
      },
      {
        _type: "featureSplit",
        id: "chsp",
        eyebrow: "CHSP",
        heading: "Entry-level services, delivered reliably.",
        body:
          "CHSP clients typically receive one or two services a week. Low volume per client makes consistency harder to schedule, not easier — and a missed visit is far more visible.",
        points: [
          "Cover for regular weekly visits, not just crisis gaps",
          "The same worker back to the same client wherever possible",
          "Workers who understand the difference between CHSP and a package",
          "Honest answers about which suburbs we can cover consistently",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Clients waiting on domestic assistance?",
        body:
          "Tell us the suburbs and the number of visits you cannot currently schedule. We will tell you honestly what we can deliver.",
        primaryLabel: "Discuss a partnership",
      },
    ],
  },

  {
    slug: "sectors",
    title: "Who we partner with",
    description:
      "Hidayah delivers aged care and NDIS services on behalf of registered providers in Melbourne's north — home care and disability providers.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Our partners",
        heading: "We deliver on behalf of registered providers.",
        body:
          "Different providers subcontract for different reasons — a region without workforce, a service type not worth building a team around, or client needs their own roster cannot meet. We work across both aged care and the NDIS, and take each on its own terms.",
        primary: { href: "/contact", label: "Discuss a partnership" },
        secondary: {
          href: "/services/how-we-work-together",
          label: "How the arrangement works",
        },
      },
      {
        _type: "serviceGrid",
        id: "partners",
        heading: "Providers we work with",
        cards: [
          {
            audience: "Aged care",
            title: "Home care providers",
            href: "/sectors/home-care-providers",
            description:
              "Support at Home and CHSP providers extending delivery capacity to their clients.",
          },
          {
            audience: "NDIS",
            title: "Disability providers",
            href: "/sectors/disability-providers",
            description:
              "NDIS providers subcontracting household tasks, personal care and community access.",
          },
        ],
      },
      {
        _type: "ctaBand",
        heading: "Not sure we fit your model?",
        body:
          "Tell us what you deliver and where. We will tell you honestly whether subcontracting to us makes sense.",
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
          "Workers matched on language, faith and gender preference",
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
        tone: "gold-tint",
        paragraphs: [
          "Our NDIS registration application is with the Quality and Safeguards Commission and has not been granted. We will not claim otherwise, and you can check the register yourself.",
          "That rules out supported independent living. Since 1 July 2026 SIL requires registration regardless of how a participant\u2019s plan is managed, and the transition pathway applies only to providers already delivering it before that date \u2014 which we were not. If a subcontractor offers you SIL without registration, that is worth a second look.",
          "It also means we do not take on specialist disability accommodation, behaviour support, or anything involving restrictive practices. Everything above we can deliver now, under subcontract to you or directly with self- and plan-managed participants.",
        ],
      },
      {
        _type: "featureSplit",
        id: "screening",
        eyebrow: "Before delivery",
        heading: "Screening and training.",
        body: "Verified before a first shift and tracked to expiry.",
        tone: "jade-tint",
        points: [
          "NDIS Worker Screening Check, verified and monitored",
          "NDIS Worker Orientation Module completed",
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
];

/**
 * Parked partner page — NOT PUBLISHED.
 *
 * Residential aged care describes personal care on a facility roster and
 * nursing delivery. We deliver personal care in the community, and no
 * nursing at all, so this stays parked until both are true and there is a
 * named clinical governance lead on /about/team.
 *
 * To restore: move it into `sectorPages`, add it under "Who we partner with"
 * in `lib/site.ts`, and drop its redirect from `next.config.ts`.
 */
export const draftSectorPages: PageDoc[] = [
  {
    slug: "sectors/residential-aged-care",
    title: "For residential aged care providers",
    description:
      "Personal care and nursing delivered on behalf of Victorian residential aged care providers, with the compliance evidence you need to demonstrate oversight.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Residential aged care providers",
        heading: "Continuity is the whole point.",
        body:
          "A different face every day costs you more than the hourly rate — in handover time, in resident distress, and in the risk that someone misses a change in condition. We allocate the same workers back to the same site wherever we possibly can.",
        primary: { href: "/contact", label: "Discuss a partnership" },
        secondary: { href: "/services/compliance", label: "How we evidence compliance" },
      },
      {
        _type: "featureSplit",
        id: "cover",
        eyebrow: "What we deliver",
        heading: "Where subcontracting actually helps.",
        body: "Most partners start with one of these and widen the scope later.",
        points: [
          "Personal care delivery, including overnight",
          "Nursing services within our clinical scope",
          "Cover for a defined ongoing service commitment",
          "Weekend and public holiday delivery",
          "Surge capacity without permanent headcount",
          "Cultural and language needs your own workforce cannot meet",
        ],
      },
      {
        _type: "richText",
        id: "standards",
        heading: "Your obligations reach through us",
        tone: "jade-tint",
        paragraphs: [
          "The Aged Care Act 2024 and the seven strengthened Quality Standards have applied since 1 November 2025. Where you subcontract delivery to an associated provider, our workers are treated as your workers, and you cannot contract out your legal responsibility.",
          "The Commission also expects you to maintain effective mechanisms to oversee us, and to notify it of the arrangement at registration, at renewal, and whenever it changes.",
          "We keep records current and can produce evidence for any worker on request, in a form you can put in front of an assessor. If we cannot evidence something, we will tell you rather than hand you a document that will not hold up.",
        ],
      },
      {
        _type: "featureSplit",
        id: "diversity",
        eyebrow: "Standard 1",
        heading: "Cultural matching, at allocation.",
        body:
          "For providers with CALD residents this is usually the hardest standard to evidence, and the first place a subcontractor lets you down.",
        tone: "gold-tint",
        points: [
          "Workers matched on language when the service is allocated",
          "Gender-matched personal care arranged as the default",
          "Halal food handling understood, including separate utensils",
          "Prayer and observance supported without the resident having to explain",
          "Care adjusted for Ramadan — meal, medication and energy patterns change",
        ],
        cta: {
          href: "/services/culturally-responsive-care",
          label: "How cultural matching works",
        },
      },
      {
        _type: "ctaBand",
        heading: "Carrying delivery gaps you cannot fill?",
        body:
          "Tell us the service type and the site. We will tell you honestly whether we can deliver it consistently.",
        primaryLabel: "Discuss a partnership",
      },
    ],
  },
];
