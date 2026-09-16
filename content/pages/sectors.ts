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
];

/**
 * Parked partner pages — NOT PUBLISHED (Sep 2026).
 *
 * The residential aged care and disability pages describe personal care,
 * nursing and SIL delivery that Hidayah does not offer while it launches
 * with domestic assistance only. The /sectors overview is parked with them,
 * since a list of one partner type is just a detour.
 *
 * To restore: move a page into `sectorPages`, re-add it under "Who we
 * partner with" in `lib/site.ts` (and the nav item's children), and drop its
 * redirect from `next.config.ts`. Disability pages also need a decision on
 * NDIS registration, which is a separate regime from aged care.
 */
export const draftSectorPages: PageDoc[] = [
  {
    slug: "sectors",
    title: "Who we partner with",
    description:
      "Hidayah delivers aged care and disability services on behalf of registered providers across Victoria — residential, home care and disability.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Our partners",
        heading: "We deliver on behalf of registered providers.",
        body:
          "Different providers subcontract for different reasons — a region without workforce, a service type not worth building a team around, or client needs their own roster cannot meet. We work with each on its own terms.",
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
            audience: "Our primary focus",
            title: "Residential aged care",
            href: "/sectors/residential-aged-care",
            description:
              "Facilities and nursing homes subcontracting personal care and nursing delivery.",
          },
          {
            audience: "Community",
            title: "Home care providers",
            href: "/sectors/home-care-providers",
            description:
              "Support at Home and CHSP providers extending delivery capacity to their clients.",
          },
          {
            audience: "Community",
            title: "Disability providers",
            href: "/sectors/disability-providers",
            description:
              "SIL, SDA and community services needing screened workers under subcontract.",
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

  {
    slug: "sectors/disability-providers",
    title: "For disability providers",
    description:
      "Screened disability support workers delivering on behalf of Victorian SIL, SDA and community providers — matched to the household, not just the roster.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "SIL, SDA and community providers",
        heading: "Matched to the household, not just the roster.",
        body:
          "In a supported independent living house, a poor match does not just make a shift awkward — it can escalate into an incident you then have to report. We take matching as seriously as availability.",
        primary: { href: "/contact", label: "Discuss a partnership" },
      },
      {
        _type: "featureSplit",
        id: "settings",
        eyebrow: "Settings we deliver in",
        heading: "Where our support workers work.",
        body: "Coverage varies by region — ask us about your specific area.",
        points: [
          "Supported Independent Living (SIL)",
          "Specialist Disability Accommodation (SDA)",
          "Community access and social participation",
          "In-home disability support",
          "Short term accommodation and respite",
          "Overnight active and sleepover shifts",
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
        heading: "Need delivery capacity for a SIL house?",
        body:
          "Tell us the setting, the pattern and the participant profile. We will be straight with you about what we can deliver consistently.",
        primaryLabel: "Discuss a partnership",
      },
    ],
  },
];
