import type { PageDoc } from "@/lib/content/types";

/**
 * Services cluster — what we deliver, and how the subcontract works.
 *
 * Audience: mostly a registered NDIS provider considering
 * subcontracting delivery to us. NDIS participants who come to us directly
 * are addressed in `content/pages/ndis.ts`, which is written in a different
 * voice — do not merge the two.
 *
 * ⚠️ No supported independent living anywhere in this cluster. Since
 * 1 July 2026 SIL requires NDIS registration regardless of plan management,
 * and ours is an application. The page is written and parked in
 * `draftServicePages` below.
 *
 * The central fact shaping all of this copy: a registered provider cannot
 * contract out its legal responsibility. The supports are delivered against
 * *their* registration, and they must be able to evidence oversight of us.
 * Every page here exists to make accepting that accountability feel safe.
 *
 * Dec 2026: repositioned to NDIS only. Nothing in this cluster should imply
 * aged care delivery, Support at Home, CHSP or the Aged Care Act.
 *
 * LANGUAGE: we deliver services under our own supervision. We do not
 * "supply staff" or "provide labour" — that framing is both inaccurate
 * and, unlicensed, an offence in Victoria.
 */
export const servicePages: PageDoc[] = [
  {
    slug: "services",
    title: "Services we deliver",
    description:
      "Hidayah delivers household tasks, personal care and community access on behalf of registered NDIS providers in Melbourne's north — and directly for self- and plan-managed participants.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "For NDIS providers",
        heading: "Capacity you can account for.",
        body:
          "We deliver NDIS supports on your behalf, under a written subcontract, using our own workers under our own supervision. You keep the participant relationship and the funding. We make sure the delivery does not become a compliance problem for you.",
        primary: { href: "/contact", label: "Discuss a partnership" },
        secondary: {
          href: "/services/how-we-work-together",
          label: "How the arrangement works",
        },
      },
      {
        _type: "serviceGrid",
        id: "what",
        heading: "What we deliver",
        intro:
          "Three supports, delivered in people's own homes and communities. A narrow range delivered consistently, rather than a wide one delivered unreliably.",
        cards: [
          {
            audience: "NDIS",
            title: "Household tasks & domestic assistance",
            href: "/services/domestic-assistance",
            description:
              "Cleaning, laundry, changing linen and keeping the home safe — by a consistent worker who notices when something changes.",
          },
          {
            audience: "NDIS",
            title: "Personal care",
            href: "/services/personal-care",
            description:
              "Showering, dressing, grooming and mobility support, at the person's pace and the way they prefer it done.",
          },
          {
            audience: "NDIS",
            title: "Community access & social support",
            href: "/services/community-access",
            description:
              "Appointments, shopping, social participation — and the things people stop doing when getting there becomes hard.",
          },
          {
            audience: "What sets us apart",
            title: "Culturally responsive care",
            href: "/services/culturally-responsive-care",
            description:
              "Workers will be matched to your participants' language, faith and gender preferences, decided at allocation rather than left to the shift.",
          },
        ],
      },
      {
        /* Respite, excursion support and counselling were named by the
           business as services it intends to offer. None has started,
           and the first support worker does not start until 8 January
           2027, so they are listed here as planned and nowhere else.
           Move one into the grid above only when it is actually being
           delivered — a planned service in a list of current ones is
           the kind of thing a provider's due diligence catches. */
        _type: "richText",
        id: "planned",
        heading: "Planned, not yet available",
        tone: "warm",
        paragraphs: [
          "We intend to offer respite, excursion support and counselling. None of them has started, and we are not taking referrals for them.",
          "They are listed here so you know where we are heading rather than discovering it in a conversation. We will move each one into the list above when it is actually being delivered, and not before.",
        ],
      },
      {
        _type: "featureSplit",
        id: "accountability",
        eyebrow: "The thing you are actually weighing up",
        heading: "You stay accountable. We make that safe.",
        body:
          "Subcontracting delivery does not move your accountability. The supports are still delivered against your registration, and you cannot contract out your responsibility. That is a real risk to hand to a subcontractor, so we make ours inspectable rather than asking you to take it on trust.",
        points: [
          "Worker screening evidence you can produce for an auditor",
          "NDIS Code of Conduct training completed and recorded",
          "Incident reporting that flows into your process the same day",
          "Audit-ready records for every worker delivering your supports",
          "Registers you can inspect, rather than a policy document",
          "A written agreement that allocates compliance obligations explicitly",
        ],
        cta: { href: "/services/compliance", label: "How we evidence compliance" },
      },
      {
        _type: "featureSplit",
        id: "when",
        eyebrow: "When providers engage us",
        heading: "The gaps subcontracting actually fills.",
        body: "Most partners start with one of these and widen the scope later.",
        tone: "tint",
        points: [
          "Participants assessed for supports you cannot yet schedule",
          "Suburbs where you have participants but no workforce",
          "A service you would rather not build a team around",
          "Cultural or language needs your own workforce cannot meet",
          "Extra capacity without permanent headcount",
          "Cover while you recruit into a permanent role",
        ],
      },
      {
        _type: "faqAccordion",
        heading: "What providers ask us first",
        tone: "warm",
        items: [
          {
            q: "Are you a registered provider?",
            a: "Not yet. We deliver supports on behalf of registered providers, who hold the registration, the funding and the participant relationship, and we deliver an agreed scope under a written subcontract. We also work directly with self- and plan-managed participants, which does not require registration.",
          },
          {
            q: "Are you registered with the NDIS Commission?",
            a: "Not yet — our application is with the Commission and has not been granted. We will never claim otherwise, and you can check the register yourself. Until it is granted we work as a subcontractor to registered providers, and directly with self- and plan-managed participants on supports that do not require registration. We do not deliver supported independent living: since 1 July 2026 that requires registration however a plan is managed.",
          },
          {
            q: "Who is responsible if something goes wrong?",
            a: "You remain legally responsible — that cannot be contracted away, and we would be wary of any subcontractor who told you otherwise. What we can do is make sure you are never surprised: same-day incident notification, written reports within 24 hours, and records that stand up at audit.",
          },
          {
            q: "How do you handle worker screening?",
            a: "Workers in risk-assessed roles hold an NDIS Worker Screening Check. We verify at source before anyone delivers a support, track credentials to expiry, and stop anyone delivering if one lapses. You can request current evidence at any time.",
          },
          {
            q: "What does the agreement look like?",
            a: "A written subcontract defining scope, responsibilities, screening obligations, reporting duties and escalation. We would rather spend time on that document up front than discover a gap during an audit.",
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
  },

  {
    slug: "services/how-we-work-together",
    title: "How we work together",
    description:
      "The subcontracting relationship explained: the written agreement, worker screening, the NDIS Code of Conduct, incident reporting, and the oversight evidence we give you.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "The arrangement",
        heading: "What subcontracting to us actually involves.",
        body:
          "Engaging a delivery subcontractor is a governance decision as much as a capacity one. This page sets out exactly what each side carries, so you can assess it properly rather than discovering the detail later.",
        primary: { href: "/contact", label: "Discuss a partnership" },
      },
      {
        _type: "richText",
        id: "model",
        heading: "The model, plainly",
        paragraphs: [
          "You hold the registration, the funding and the relationship with the participant. We deliver an agreed scope of supports to them, using our own workers under our own supervision, and we are accountable to you under a written agreement.",
          "Critically, you cannot contract out your legal responsibility. The supports are delivered against your registration, so your obligations around screening, the NDIS Code of Conduct and the Practice Standards reach through us.",
          "Everything below exists so that you can demonstrate that oversight without having to chase us for it.",
        ],
      },
      {
        _type: "stepProcess",
        heading: "How an arrangement starts",
        tone: "tint",
        steps: [
          {
            title: "Scope conversation",
            body: "Which supports, which suburbs, what volume, and any participant needs that should shape who delivers them.",
          },
            {
            title: "An honest capacity answer",
            body: "Including when it is no. A subcontractor who accepts scope they cannot deliver creates a worse problem than an unfilled gap.",
          },
          {
            title: "Written agreement",
            body: "Scope, responsibilities, screening obligations, reporting duties, escalation and indemnities — allocated explicitly rather than assumed.",
          },
          {
            title: "Delivery and oversight",
            body: "Supports delivered, records kept current, incidents reported same-day, and evidence available whenever you ask.",
          },
        ],
      },
      {
        _type: "pricingTable",
        id: "responsibilities",
        heading: "Who carries what",
        intro:
          "The short version: you carry the legal responsibility, we carry the delivery and the evidence that lets you discharge it.",
        columns: ["Responsibility", "Registered provider", "Hidayah"],
        rows: [
          ["Registration and funding", "Holds both", "Neither"],
          ["Relationship with the participant", "Holds it", "Delivers to them"],
          ["Legal responsibility for quality and safety", "Cannot be contracted out", "Accountable to you by agreement"],
          ["Worker screening", "Responsible for the supports", "Verifies at source, tracks to expiry"],
          ["Code of Conduct compliance", "Must take reasonable steps", "Trains and records"],
          ["Incident reporting to the Commission", "Reports", "Notifies you same-day, written report in 24 hours"],
          ["Day-to-day supervision of our workers", "Not required to", "Ours"],
        ],
        note:
          "General guidance, not legal advice, and not a substitute for the written agreement between us. Confirm your own obligations with the NDIS Quality and Safeguards Commission.",
      },
      {
        _type: "featureSplit",
        id: "evidence",
        eyebrow: "What you get for oversight",
        heading: "Evidence, without chasing us for it.",
        body:
          "The Commission expects you to maintain effective oversight mechanisms. These are ours, and you can call on any of them.",
        points: [
          "Current screening and credentialing evidence for any worker, on request",
          "Summary compliance reporting across everyone delivering your services",
          "Same-day incident notification, written report within 24 hours",
          "Prompt notice of anything that changes your Commission notification",
          "A named contact who knows your arrangement, not a general inbox",
          "Honest escalation when something is not working, before it becomes a finding",
        ],
        cta: { href: "/services/compliance", label: "Our compliance standard" },
      },
      {
        _type: "ctaBand",
        heading: "Want to see the agreement before you commit?",
        body:
          "Ask for our subcontract template and governance pack. We would rather you interrogate it now than find a gap at audit.",
        primaryLabel: "Discuss a partnership",
      },
    ],
  },

  {
    slug: "services/domestic-assistance",
    title: "Domestic assistance & household tasks",
    description:
      "Household tasks and domestic assistance for NDIS participants — cleaning, laundry, linen and a home that stays safe to use — delivered by screened workers under our own supervision in Melbourne's north.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "What we deliver",
        heading: "A safe, clean home is what keeps someone living in it.",
        body:
          "Called household tasks in most NDIS plans and domestic assistance in plain English — the same worker back to the same home wherever it can be arranged, because nobody should have to let a stranger in every week.",
        primary: { href: "/contact", label: "Discuss a partnership" },
        secondary: {
          href: "/services/how-we-work-together",
          label: "How the arrangement works",
        },
      },
      {
        /* Scope is agreed per partner in writing. Check each item against the
           partner's own service definitions and the participant's plan
           before it goes into an agreement. */
        _type: "featureSplit",
        id: "scope",
        eyebrow: "The service",
        heading: "What domestic assistance covers.",
        body: "Scope is agreed with you in writing rather than assumed.",
        points: [
          "General house cleaning — kitchens, bathrooms, floors and vacuuming",
          "Laundry, ironing and changing bed linen",
          "Washing up, and keeping the kitchen safe and hygienic",
          "Tidying to keep walkways clear and reduce trip hazards",
          "Unaccompanied shopping, where it is part of the participant's plan",
        ],
      },
      {
        _type: "featureSplit",
        id: "noticing",
        eyebrow: "More than cleaning",
        heading: "Often the person who sees the home most.",
        body:
          "A household tasks worker may be in a participant's home more often than anyone else in their support team. We will train our workers to notice what that makes visible, and to tell you.",
        tone: "warm",
        points: [
          "Changes in how someone is managing — spoiled food, unopened mail, missed medication",
          "New hazards — a loose rug, a broken rail, a bathroom that has become unsafe",
          "Signs of a fall, confusion or distress",
          "Concerns about elder abuse or neglect, reported under your procedures",
        ],
      },
      {
        _type: "featureSplit",
        id: "quality",
        eyebrow: "How we keep it safe",
        heading: "What every worker will have before they enter a participant's home.",
        body: "Checked before first delivery, tracked to expiry, evidence available on request.",
        tone: "tint",
        points: [
          "NDIS Worker Screening Checks for workers in risk-assessed roles",
          "Working with Children Check where a participant is under 18",
          "NDIS Code of Conduct training completed and recorded",
          "First aid and CPR, current and tracked to expiry",
          "Infection prevention and control",
          "Safe manual handling and safe use of cleaning products",
          "Dementia awareness",
          "Elder abuse awareness and reporting obligations",
        ],
        cta: { href: "/services/compliance", label: "Full compliance standard" },
      },
      {
        _type: "ctaBand",
        heading: "Participants waiting on household support?",
        body: "Tell us the suburbs and the number of visits, and anything about your participants that should shape who we send.",
        primaryLabel: "Discuss a partnership",
      },
    ],
  },

  {
    slug: "services/compliance",
    title: "How we evidence compliance",
    description:
      "Worker screening, Code of Conduct, incident reporting and audit-ready records — the evidence a registered provider needs to demonstrate oversight of a subcontractor.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Governance",
        heading: "Built to be inspected.",
        body:
          "The supports are delivered against your registration, and you are expected to evidence oversight of us. Everything here exists so that you can, without having to chase us.",
        primary: { href: "/contact", label: "Request our governance pack" },
      },
      {
        _type: "featureSplit",
        id: "screening",
        eyebrow: "Screening and eligibility",
        heading: "Checked at source, before delivery.",
        body: "Against the issuing register where one exists — never against a scan someone sent us.",
        points: [
          "NDIS Worker Screening Checks for workers in risk-assessed roles",
          "Working with Children Check where a participant is under 18",
          "Right to work in Australia verified",
          "Qualifications sighted and verified",
          "Reference checks completed before first delivery",
          "Immunisation status recorded and current",
          "No delivery by anyone whose credential has lapsed",
        ],
      },
      {
        _type: "featureSplit",
        id: "conduct",
        eyebrow: "Code of Conduct",
        heading: "Trained, recorded, and enforceable.",
        body:
          "The NDIS Code of Conduct applies to us and to every one of our workers, whether or not we are registered. You must take reasonable steps to ensure compliance — here is how we make that demonstrable.",
        tone: "tint",
        points: [
          "Code of Conduct training completed before first delivery, and refreshed",
          "Records available for any worker on request",
          "Conduct concerns investigated and reported to you",
          "Cultural safety training for every worker, not only new starters",
          "Manual handling, infection control and dementia awareness current",
        ],
      },
      {
        _type: "featureSplit",
        id: "incidents",
        eyebrow: "When something goes wrong",
        heading: "You hear it from us, the same day.",
        body:
          "You carry the reportable incident obligation. You cannot discharge it if we sit on information.",
        points: [
          "Same-day notification of any incident during our delivery",
          "Written incident report within 24 hours",
          "Support for your reportable incident obligations to the Commission",
          "Review of the worker's involvement where appropriate",
          "Trend review, so a recurring problem is treated as a system issue",
        ],
      },
      {
        _type: "richText",
        id: "audit",
        heading: "Evidence for your audits",
        paragraphs: [
          "You can request current compliance evidence for any worker delivering your services, in a form you can put in front of an assessor.",
          "We can also provide summary reporting across everyone delivering under your arrangement — useful when you are preparing for an audit and need to demonstrate oversight of your subcontractors.",
          "If we cannot evidence something, we will say so rather than produce a document that will not survive scrutiny.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Want the detail before you engage us?",
        body:
          "Ask for our governance pack — screening policy, incident procedure, Code of Conduct approach and a sample compliance report.",
        primaryLabel: "Discuss a partnership",
      },
    ],
  },

  {
    slug: "services/culturally-responsive-care",
    title: "Culturally responsive care",
    description:
      "Workers will be matched to your participants' language, faith and gender preferences, decided at allocation rather than left to the shift.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Where we are genuinely different",
        heading: "Your CALD participants, properly supported.",
        body:
          "Culturally safe support is explicit in the NDIS Practice Standards, and it is usually hardest to deliver for participants whose language or faith your own workforce cannot match. Letting someone into your home every week is personal — this is the part of our service we built deliberately.",
        primary: { href: "/contact", label: "Talk to us about your participants" },
      },
      {
        _type: "richText",
        id: "why",
        heading: "Why this is worth solving properly",
        paragraphs: [
          "When someone is tired, unwell, or managing a disability that already takes effort to explain, the work of explaining their own household to a stranger as well is not small. A worker who wipes a halal kitchen with the wrong cloth, walks through the house in shoes, or moves a prayer mat to vacuum is not causing a minor inconvenience — for many people it is genuinely distressing, and it is what their family remembers.",
          "For a registered provider it is also an evidence problem. The NDIS Practice Standards require culturally safe support, and demonstrating you have delivered it for a participant whose language nobody on your roster speaks is difficult.",
          "This page is concrete rather than reassuring, because vague statements about cultural sensitivity are exactly what has failed families before.",
        ],
      },
      {
        _type: "featureSplit",
        id: "practice",
        eyebrow: "In practice",
        heading: "What we actually do at allocation.",
        body:
          "These are commitments, not aspirations. Where we cannot meet one in your region, we will tell you before you engage us.",
        tone: "warm",
        points: [
          "Workers will be matched on language when the service is allocated, not on request",
          "A worker of the gender the household prefers, arranged at allocation",
          "Halal kitchens respected, including separate utensils and cleaning cloths",
          "Shoes off at the door, and household customs followed without being asked",
          "Prayer spaces, religious books and objects handled with care, or left alone",
          "Visits scheduled around prayer times and Ramadan",
          "Cultural safety training for every worker, not only new starters",
        ],
      },
      {
        /* This block used to name five community languages as workforce
           capability. None was confirmed against the roster, so it was
           cut. What stands here is the matching process, which is true
           and is also the more useful answer: a language list is worth
           nothing to a coordinator without the suburb and the shift
           pattern attached to it. Publish a list again only when there
           is a roster behind it. */
        _type: "richText",
        id: "languages",
        heading: "If you need a language matched",
        tone: "tint",
        paragraphs: [
          "We do not publish a list of languages, and we would treat another provider's list with caution. A list is the least useful thing here, because it answers the wrong question. So does a total: a provider can truthfully claim twenty languages and still have nobody available in your participant's suburb on a Tuesday night.",
          "The question worth asking is whether a language can be matched for a specific participant, in a specific region, on a specific pattern — consistently, not once. That is the question we answer.",
          "Tell us the language, the region and the pattern, and we will tell you whether we can match it consistently, only sometimes, or not at all. A no arrives before you commit a participant rather than after.",
        ],
      },
      {
        _type: "richText",
        id: "everyone",
        heading: "This is for every participant, not only Muslim families",
        paragraphs: [
          "We are named for a concept from Islamic tradition and we understand Muslim households well. That is where our expertise started and we do not hide it.",
          "But the underlying skill — noticing what matters in someone's home and working around it rather than over it — applies to every participant. A Greek grandmother, a Vietnamese father, an Aboriginal Elder, a same-sex couple who have had poor experiences before: the work is the same work.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Tell us about your participants.",
        body:
          "Which languages, which observances, which preferences. We will tell you honestly what we can match in your region.",
        primaryLabel: "Discuss a partnership",
      },
    ],
  },

  {
    slug: "services/personal-care",
    title: "Personal care",
    description:
      "Showering, dressing, grooming and mobility support delivered in people's own homes across Melbourne's north, for NDIS participants.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "What we deliver",
        heading: "The part of the day people most want to get right.",
        body:
          "Personal care is the most intimate support anyone receives, and the one where a bad match is felt immediately. We arrange gender-matched workers from the start, so nobody has to ask — and we keep the same worker coming back wherever we can.",
        primary: { href: "/contact", label: "Discuss a partnership" },
        secondary: {
          href: "/services/how-we-work-together",
          label: "How the arrangement works",
        },
      },
      {
        /* Delivered in the community — a person's own home — not on a facility
           roster. Residential delivery is a different operating model and it
           is parked; see draftServicePages at the foot of this file. */
        _type: "featureSplit",
        id: "scope",
        eyebrow: "What is included",
        heading: "Support with daily living, at home.",
        body:
          "Scope is agreed in writing with each partner or participant rather than assumed. Check each item against your own service definitions before it goes into an agreement.",
        points: [
          "Showering, bathing and personal hygiene",
          "Dressing, grooming and personal presentation",
          "Continence support",
          "Mobility support and safe manual handling",
          "Meal preparation, and support with eating and nutrition",
          "Prompting and support with medication, within our scope",
          "Noticing and reporting a change in someone's condition",
        ],
      },
      {
        _type: "featureSplit",
        id: "quality",
        eyebrow: "Before anyone delivers",
        heading: "What every worker will have first.",
        body: "Verified at source, tracked to expiry, evidence available on request.",
        tone: "tint",
        points: [
          "Certificate III in Individual Support, or actively working towards it",
          "NDIS Worker Screening Check, verified at source and tracked to expiry",
          "Working with Children Check where a participant is under 18",
          "NDIS Code of Conduct training, completed and recorded",
          "NDIS Worker Orientation Module",
          "First aid and CPR, current and tracked to expiry",
          "Manual handling and infection prevention and control",
          "Dementia awareness",
          "Elder abuse awareness and mandatory reporting obligations",
        ],
        cta: { href: "/services/compliance", label: "Full compliance standard" },
      },
      {
        _type: "richText",
        id: "scope-limits",
        heading: "What we do not do",
        tone: "warm",
        paragraphs: [
          "We do not deliver nursing or any clinical procedure. Wound care, injections, catheter and PEG management and clinical assessment are outside our scope, and we will say so rather than stretch to win work.",
          "We do not deliver supported independent living, specialist disability accommodation, behaviour support, or anything involving restrictive practices. Our NDIS registration application has not been granted, and since 1 July 2026 supported independent living requires registration however a participant's plan is managed.",
          "If someone's needs move beyond what we can safely deliver, we will tell you early — while there is still time to arrange something better.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Need personal care delivered?",
        body:
          "Tell us the suburbs, the pattern and anything about the person that should shape who we send. We will tell you honestly what we can cover.",
        primaryLabel: "Discuss a partnership",
      },
    ],
  },

  {
    slug: "services/community-access",
    title: "Community access & social support",
    description:
      "Support to get to appointments, shopping and social activities across Melbourne's north, for NDIS participants.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "What we deliver",
        heading: "The things people stop doing when getting there gets hard.",
        body:
          "Appointments missed because there was no lift. Shopping that became too much. A community someone drifted out of. This is the support that puts those back within reach — and the one families notice most.",
        primary: { href: "/contact", label: "Discuss a partnership" },
        secondary: {
          href: "/services/how-we-work-together",
          label: "How the arrangement works",
        },
      },
      {
        _type: "featureSplit",
        id: "scope",
        eyebrow: "What is included",
        heading: "Getting out, and being supported while out.",
        body: "Agreed in writing, and matched to what the person actually wants to do.",
        points: [
          "Transport to medical and allied health appointments",
          "Support during the appointment where that is wanted",
          "Shopping — with the person, not instead of them",
          "Social participation: groups, classes, visiting people, the mosque or church",
          "Support to use public transport with more confidence",
          "Companionship and conversation, in the person's own language where we can",
        ],
      },
      {
        _type: "featureSplit",
        id: "safety",
        eyebrow: "Before anyone drives",
        heading: "What transport actually requires.",
        body:
          "Carrying someone in a car is a real risk, and it is where under-prepared providers get caught out.",
        tone: "tint",
        points: [
          "A current, valid driver licence, verified and re-checked",
          "Comprehensive motor insurance covering the carriage of participants",
          "A roadworthy vehicle with working seatbelts and current registration",
          "Worker screening and Code of Conduct training, same as every other service",
          "A clear position on who pays for running costs, agreed in advance",
        ],
        cta: { href: "/services/compliance", label: "How we evidence compliance" },
      },
      {
        _type: "ctaBand",
        heading: "Need community access delivered?",
        body:
          "Tell us the suburbs and the pattern. We will tell you honestly what we can cover consistently, and what we cannot.",
        primaryLabel: "Discuss a partnership",
      },
    ],
  },
];

/**
 * Parked services — NOT PUBLISHED (Sep 2026).
 *
 * Hidayah launches with domestic assistance only. Personal care and nursing
 * are held here rather than deleted, because both are planned once the
 * business expands. Publishing them now would advertise services we cannot
 * deliver — nursing in particular claims Registered and Enrolled Nurses and
 * AHPRA monitoring that do not exist yet.
 *
 * To restore one: move it into `servicePages`, re-add its nav entry in
 * `lib/site.ts` and its card on /services and the homepage, and drop its
 * redirect from `next.config.ts`. Nursing also needs a named clinical
 * governance lead on /about/team before it goes live.
 */
export const draftServicePages: PageDoc[] = [
  {
    slug: "services/nursing",
    title: "Nursing services",
    description:
      "Clinical care delivered by Registered and Enrolled Nurses on behalf of registered providers — AHPRA verified at source and monitored for changes.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Clinical services",
        heading: "Nursing care, verified at source.",
        body:
          "AHPRA registration is checked against the register itself, not against a document someone emailed us, and re-checked for changes. A lapsed registration suspends a nurse from delivery automatically.",
        primary: { href: "/contact", label: "Discuss a partnership" },
      },
      {
        _type: "featureSplit",
        id: "scope",
        eyebrow: "What we deliver",
        heading: "Clinical care in homes and residential settings.",
        body: "Scope depends on registration and endorsement, and we will not deliver outside it.",
        points: [
          "Assessment, care planning and clinical documentation",
          "Medication management and administration where endorsed",
          "Wound care and chronic disease management",
          "Continence and diabetes management",
          "Clinical observations and appropriate escalation to you",
          "Supervising our own care workers delivering your services",
        ],
      },
      {
        _type: "featureSplit",
        id: "verified",
        eyebrow: "Before delivery",
        heading: "What is verified.",
        body: "Tracked to expiry, not checked once at onboarding.",
        tone: "tint",
        points: [
          "AHPRA registration verified at source and monitored for changes",
          "Medication endorsement recorded where held",
          "NDIS Worker Screening Checks for workers in risk-assessed roles",
          "Immunisation status current",
          "Basic life support, manual handling and infection control",
          "NDIS Code of Conduct training",
        ],
        cta: { href: "/services/compliance", label: "Full compliance standard" },
      },
      {
        _type: "ctaBand",
        heading: "Need clinical delivery capacity?",
        body: "Tell us the service type and the region. We will tell you honestly what we can sustain.",
        primaryLabel: "Discuss a partnership",
      },
    ],
  },

  {
    /* SUPPORTED INDEPENDENT LIVING — NOT PUBLISHED, AND NOT LAWFUL FOR US YET.
     *
     * Since 1 July 2026 every provider delivering SIL must be registered with
     * the NDIS Quality and Safeguards Commission, regardless of how a
     * participant's plan is managed (registration group 0138). The transition
     * pathway covers only providers already delivering SIL before that date;
     * our ABN dates from 18 August 2026, so it cannot apply to us.
     *
     * Do NOT publish this, link it, or offer SIL in any conversation until
     * the Commission grants registration. To restore: set
     * `site.ndisRegistration` to "registered" with its number, move this into
     * `servicePages`, add it to the nav and the /services grid, and remove the
     * "what we cannot take on yet" blocks from /sectors/disability-providers,
     * /services/personal-care and /ndis/for-participants.
     *
     * Before publishing, this page also needs an honest answer on overnight
     * staffing and absence cover — SIL is the hardest roster to fill and the
     * least forgiving when it is not. */
    slug: "services/supported-independent-living",
    title: "Supported independent living",
    description:
      "Rostered support in a participant's home, delivered on behalf of registered NDIS providers.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "NDIS",
        heading: "The roster that cannot have a gap.",
        body:
          "Supported independent living is the support people live inside. A missed shift is not an inconvenience — it is someone without help overnight. We staff it with named primary and backup workers, or we decline it.",
        primary: { href: "/contact", label: "Discuss a partnership" },
      },
      {
        _type: "featureSplit",
        id: "scope",
        eyebrow: "What we deliver",
        heading: "Support in a shared or individual home.",
        body: "Agreed with the provider in writing, participant by participant.",
        points: [
          "Daily living support in the participant's own home",
          "Active overnight support and sleepovers",
          "Support with household routines and meals",
          "Working alongside a participant's existing support team",
          "Workers will be matched on language, faith and gender preference",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Need SIL delivery capacity?",
        body:
          "Tell us the house, the roster pattern and the participant profile. We will be straight with you about what we can staff consistently.",
        primaryLabel: "Discuss a partnership",
      },
    ],
  },
];
