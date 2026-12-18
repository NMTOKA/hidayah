import type { PageDoc } from "@/lib/content/types";

/**
 * About cluster.
 *
 * The reader is a manager at a registered provider deciding whether to
 * subcontract delivery to us, so this cluster answers "who are we dealing
 * with and who is accountable" — not "why should my mother choose you".
 *
 * Still outstanding, and deliberately absent rather than invented: the real
 * founding story (see the comment on /about/our-story), the office address,
 * and the exact suburbs we cover. None of these are placeholders on the page
 * — where a fact is missing the copy either omits it or says it is confirmed
 * on request.
 *
 * /about/team names roles rather than people at the business's instruction
 * (19 Dec 2026) and commits to giving names and contact details before a
 * support starts. Do not reintroduce names, biographies or photographs
 * there without being asked for them.
 */
export const aboutPages: PageDoc[] = [
  {
    slug: "about",
    title: "About Hidayah",
    description:
      "Hidayah Care Australia delivers NDIS supports on behalf of registered providers in Melbourne's north, under written subcontract, using its own workers under its own supervision.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "About us",
        heading: "Hidayah means guidance.",
        body:
          "We are a disability support provider based in Roxburgh Park. We deliver NDIS supports to participants on behalf of registered providers, under a written subcontract, using our own workers under our own supervision. The provider keeps the registration, the funding and the relationship with the participant. Our job is to make the delivery something they can account for.",
        primary: { href: "/contact", label: "Discuss a partnership" },
        secondary: {
          href: "/services/how-we-work-together",
          label: "How the arrangement works",
        },
      },
      {
        _type: "serviceGrid",
        id: "about-nav",
        heading: "More about us",
        cards: [
          { title: "Our team", href: "/about/team", description: "Who is accountable for the services we deliver." },
          { title: "Our story", href: "/about/our-story", description: "Why Hidayah exists and what we set out to do differently." },
          { title: "Quality & governance", href: "/about/quality-and-safety", description: "How we are governed and held to account." },
          { title: "Where we work", href: "/about/locations", description: "The suburbs we currently deliver in." },
        ],
      },
      {
        _type: "ctaBand",
        heading: "Want to talk to someone?",
        body: "Whether you are weighing up subcontracting delivery, or looking for work with us — start with a conversation.",
      },
    ],
  },

  {
    slug: "about/team",
    title: "Our team",
    description: "The people accountable for the supports Hidayah Care Australia delivers, and what each of them is responsible for.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Our team",
        heading: "The people accountable for delivery.",
        body:
          "Participants, families and registered providers should be able to see who is responsible for our supports before they sign anything. We will give you the names and contact details of our team before any support starts.",
        primary: { href: "/contact", label: "Discuss a partnership" },
      },
      {
        /* Roles rather than names, at the business's instruction
           (19 Dec 2026). The page previously named the Director and the
           Operations Manager; it now describes the accountabilities and
           commits to giving names and contact details before a support
           starts, which is the thing a participant or a provider
           actually needs. Do not re-add names without being asked, and
           do not add a biography, qualification or photograph that has
           not been supplied. */
        _type: "featureSplit",
        id: "director",
        eyebrow: "Director",
        heading: "Accountable for every support we deliver.",
        body:
          "Our Director leads Hidayah Care Australia and is accountable for all the supports we deliver. Our Director has 27 years of teaching experience, including teaching students with disability.",
        points: [
          "Written agreements with participants and registered providers",
          "Complaints Manager and Privacy Officer",
          "Incident reporting to the providers we work with and, where required, to the NDIS Commission",
          "Making sure workers are screened and trained before they deliver any support",
        ],
      },
      {
        _type: "featureSplit",
        id: "operations",
        eyebrow: "Operations Manager",
        heading: "Your contact once a support starts.",
        tone: "sand",
        body:
          "Our Operations Manager runs our supports day to day and is the main contact once a support starts.",
        points: [
          "Recruitment, rostering, worker matching and cover when someone is away",
          "Checking that screening and training are current before a first shift",
          "Recording incidents, feedback and complaints, and escalating them to the Director",
          "Keeping registers up to date for providers and auditors",
        ],
      },
      {
        /* Revisit before nursing or any other clinical service is restored
           from `draftServicePages` — that needs a named clinical governance
           lead on this page first. */
        _type: "richText",
        id: "clinical",
        heading: "Clinical governance",
        tone: "tint",
        paragraphs: [
          "We deliver domestic assistance, which is not a clinical service, and we do not currently employ nurses. If we add clinical services, this page will name the person who holds clinical governance responsibility before we deliver any of them.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Want to speak to our Director?",
        body: "Tell us what support you need, and our Director will be in touch.",
      },
    ],
  },

  {
    slug: "about/our-story",
    title: "Our story",
    description: "Why Hidayah Care Australia was founded and what we set out to do differently.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Our story",
        heading: "Founded because the fix belongs at allocation.",
        body:
          "Hidayah was started by people who had watched their own parents and grandparents receive care from workers who could not speak with them — and who concluded that the problem is decided long before anyone reaches the door, in who gets sent.",
      },
      {
        /* Interim copy. This says what is true today without inventing
           biography: no founder names, no dates, no first-year numbers.
           Replace this whole block with the real founding story when it is
           supplied — who started Hidayah, when, what prompted it, and what
           the first year looked like. It is the most-read page on a provider
           site after the service pages, and a generic version of it is worse
           than none. */
        _type: "richText",
        id: "story",
        heading: "Why we exist",
        paragraphs: [
          "A participant can receive technically correct support and still be poorly served by it. If the worker cannot speak their language, does not know why the utensils are kept separate, or treats prayer as an interruption to the schedule, the care is being delivered to someone else's idea of that household.",
          "Registered providers know this. Standard 1 makes diversity their obligation, and it is hardest to evidence exactly where their own workforce cannot match a client's language or faith. That is the gap we were built to close.",
          "We concluded that the fix is not better instructions at the bedside — it is the allocation decision. Match on language, gender and observance when the service is assigned, and most of what families complain about never happens. Leave it to the shift and no amount of cultural awareness training recovers it.",
          "So we are building a workforce deliberately rather than opportunistically, and we made our compliance inspectable, because a provider subcontracting delivery to us is accountable for our workers as if they were its own.",
        ],
      },
      {
        _type: "featureSplit",
        id: "values",
        eyebrow: "What we hold ourselves to",
        heading: "Four things we do not compromise on.",
        body: "These are the standards we would want applied to our own families.",
        tone: "tint",
        points: [
          "Tell people the truth, including when it costs us the work",
          "Match workers to households properly, every time",
          "Pay and treat our staff well, because care quality follows from it",
          "Respect how a household runs rather than expecting it to adapt to us",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Want to work with us?",
        body: "Whether you are a registered provider considering subcontracting delivery, or a support worker looking for work — start with a conversation.",
      },
    ],
  },

  {
    slug: "about/quality-and-safety",
    title: "Quality and safety",
    description:
      "How Hidayah is governed, our obligations under the NDIS, our registration position, and how to raise a concern.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Governance",
        heading: "Who holds us to account, and how to use them.",
        body:
          "Our registration has not been granted, so where we deliver under subcontract the registered provider carries the legal responsibility — and we make our compliance inspectable to them rather than asking to be trusted. You also have a right to complain to a regulator directly, and we will never make that difficult to find out about.",
      },
      {
        /* Victorian labour hire licensing: whether the scheme applies to the
           subcontracted delivery model is unconfirmed, pending a call to the
           Labour Hire Authority (1300 545 200). Tracked in docs/ROADMAP.md
           Phase 1. Deliberately not discussed on this page — asserting either
           answer before it is confirmed would be a claim we cannot support. */
        _type: "richText",
        id: "registration",
        heading: "How we are engaged",
        paragraphs: [
          "Hidayah delivers NDIS supports as a subcontractor to registered providers, and directly for self-managed and plan-managed participants. Where a registered provider engages us, they hold the registration, the funding and the relationship with the participant.",
          "Subcontracting does not move their accountability to us. The supports are still delivered against their registration, so we are engaged under a written agreement that allocates screening, reporting and escalation explicitly rather than leaving them to goodwill.",
          "Every worker will meet the NDIS worker screening requirements and the NDIS Code of Conduct, and we will keep the evidence current so it can be produced for any worker on request.",
        ],
      },
      {
        /* The NDIS position, stated plainly because it is checkable: anyone
           can search the Commission's register and find nothing. Update this
           block and `site.ndisRegistration` together when it is granted. */
        _type: "richText",
        id: "ndis",
        heading: "Our NDIS position",
        tone: "warm",
        paragraphs: [
          "Our application for NDIS provider registration is with the NDIS Quality and Safeguards Commission and has not been granted. We are not a registered NDIS provider today and we will not describe ourselves as one.",
          "That is not a barrier to most of what we do. We deliver NDIS supports as a subcontractor to registered providers, and directly for self-managed and plan-managed participants — neither requires us to be registered.",
          "It does rule some things out, and we would rather say so here than in a meeting. We do not deliver supported independent living: since 1 July 2026 that requires registration regardless of how a participant's plan is managed. We also do not deliver specialist disability accommodation, behaviour support, or any support involving restrictive practices.",
          "Our application covers therapeutic supports and group-based activity in the community, each with a nominated delegate who holds membership of the relevant professional body. Neither is a support we deliver today. They become available when the Commission grants the registration and the audit is passed — not before, and we will say so on this page when it happens.",
          "Whether or not we are registered, the NDIS Code of Conduct applies to us and to every worker. Every worker will hold a current NDIS Worker Screening Check and will have completed the NDIS Worker Orientation Module before they support anyone — checked before a first shift is allocated, not after.",
          "We are being straight about the stage we are at: our first support worker starts on 8 January 2027. Until then we have no delivery workforce, and anything on this site written about workers describes what will be in place before a participant is supported, not a roster operating today.",
        ],
      },
      {
        _type: "featureSplit",
        id: "standards",
        eyebrow: "The standards we work to",
        heading: "What applies to us.",
        body:
          "Some of these apply to us whether or not our registration is granted. We do not get to pick.",
        points: [
          "The NDIS Code of Conduct, which binds registered and unregistered providers alike, and every worker",
          "NDIS worker screening requirements for workers in risk-assessed roles",
          "The NDIS Practice Standards, which apply to the supports we deliver under a registered provider's registration",
          "Incident reporting obligations under the NDIS Commission",
          "Privacy Act 1988 and the Australian Privacy Principles",
        ],
      },
      {
        /* Added Dec 2026 from the Provider+ governance work. Only name a
           register here once it genuinely exists and is being maintained —
           an auditor and a provider's quality manager will both ask to see
           them, and a listed register that is empty is worse than an
           unlisted one. Progress is tracked in docs/GOVERNANCE.md. */
        _type: "featureSplit",
        id: "oversight",
        eyebrow: "How we evidence it",
        heading: "The records behind the claim.",
        body:
          "A provider subcontracting delivery to us is accountable for our workers as if they were its own, so \u201ctrust us\u201d is not an answer. These are the records we keep, and a provider or an auditor can ask to see any of them.",
        tone: "sand",
        points: [
          "A worker check register — screening, clearances and training, with expiry dates tracked",
          "Incident, feedback and complaints registers, each with what was done about the entry",
          "A continuous improvement register, so a complaint has to end in a change or a reason",
          "Conflict of interest and compliance registers, reviewed at each governance meeting",
          "Version control on every policy, so you can see which version applied on a given day",
        ],
      },
      {
        /* Business continuity and emergency planning. Written against the
           Hume City Council Municipal Emergency Management Plan 2025–2027,
           which is the plan that actually governs our service area. Do not
           claim a tested plan until it has been tested. */
        _type: "richText",
        id: "continuity",
        heading: "When something goes wrong",
        paragraphs: [
          "Heat, fire and flood are the emergencies that matter in Melbourne\u2019s north, and the people we support are among the least able to absorb them. We plan against the Hume City Council municipal emergency management plan rather than a generic template.",
          "Each client has a named worker and a backup, so an absence is covered rather than cancelled. If a visit cannot go ahead we call the person, we call the provider who holds their care, and we say when we will be there instead \u2014 we do not leave a cancellation to be discovered at the door.",
          "Every person we support has our mobile number and the numbers of the services to call if ours is unreachable. We would rather they ring someone else than no one.",
        ],
      },
      {
        _type: "richText",
        id: "raise",
        heading: "Raising a concern",
        tone: "warm",
        paragraphs: [
          "Tell us first if you are comfortable doing so — we would rather hear it and fix it. But you are not required to.",
          "Contact the NDIS Quality and Safeguards Commission on 1800 035 544.",
          "Raising a complaint will never affect the care you receive from us. See our feedback and complaints page for the full process.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Have a concern about our service?",
        body: "Tell us directly, or go straight to the regulator. Both are legitimate.",
        primaryHref: "/legal/feedback-and-complaints",
        primaryLabel: "Feedback and complaints",
      },
    ],
  },


  {
    slug: "about/locations",
    title: "Locations",
    description: "Where Hidayah Care Australia currently delivers NDIS supports: the Hume City Council area and Melbourne's north.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Where we work",
        heading: "Where we can currently deliver.",
        body:
          "We are based in Roxburgh Park and starting close to home, in Melbourne's north. Rather than claim coverage we cannot staff, we will tell you honestly what we can deliver consistently in a given suburb.",
        primary: { href: "/contact", label: "Check your area" },
      },
      {
        /* Still to add, neither invented in the meantime: the registered
           office address, and the confirmed suburbs or council areas we cover.
           Hume City Council was confirmed as the core service area in Dec 2026
           and is the council whose emergency management plan we plan against;
           the surrounding suburbs are deliberately left unnamed until we can
           staff them. Geelong, Ballarat and Bendigo were removed in Sep 2026 — they were
           aspirational, not places a new domestic assistance service based in
           Roxburgh Park can reliably reach. Each region should eventually get its own page — location
           landing pages are the bulk of a care provider's organic search
           traffic and the highest-return content to add after launch. */
        _type: "richText",
        id: "locations",
        heading: "Our service areas",
        paragraphs: [
          "Hidayah Care Australia is based in Roxburgh Park and delivers NDIS supports across the Hume City Council area and the northern suburbs around it. We will widen that as our workforce grows, not before.",
          "Coverage genuinely varies by suburb, so we confirm it against your actual clients rather than publishing a map. A weekly visit is only worth promising if the same worker can reliably get there every week.",
          "Tell us the suburbs and the number of visits, and we will give you a straight answer at the first conversation — including when the answer is that we cannot deliver it consistently yet.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Not sure if we cover your area?",
        body: "Tell us the suburbs. We will give you a straight answer.",
      },
    ],
  },
];
