import type { PageDoc } from "@/lib/content/types";

/**
 * Services cluster — what we deliver, and how the subcontract works.
 *
 * Audience: mostly a registered aged care or NDIS provider considering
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
 * contract out its legal responsibility. Our workers count as *their*
 * workers under the Act, and they must be able to evidence oversight to
 * the Commission. Every page here exists to make accepting that
 * accountability feel safe.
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
      "Hidayah delivers domestic assistance, personal care and community access on behalf of registered aged care and NDIS providers in Melbourne's north — and directly for self- and plan-managed NDIS participants.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "For aged care and NDIS providers",
        heading: "Capacity you can account for.",
        body:
          "We deliver funded aged care and NDIS supports on your behalf, under a written subcontract, using our own workers under our own supervision. You keep the client relationship and the funding. We make sure the delivery does not become a compliance problem for you.",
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
          "Three supports, delivered in people's own homes and communities — under the Aged Care Act for older people, and under the NDIS for participants. The same workers, the same standard, two funding streams.",
        cards: [
          {
            audience: "Aged care & NDIS",
            title: "Domestic assistance & household tasks",
            href: "/services/domestic-assistance",
            description:
              "Cleaning, laundry, changing linen and keeping the home safe — by a consistent worker who notices when something changes.",
          },
          {
            audience: "Aged care & NDIS",
            title: "Personal care",
            href: "/services/personal-care",
            description:
              "Showering, dressing, grooming and mobility support, at the person's pace and the way they prefer it done.",
          },
          {
            audience: "Aged care & NDIS",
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
              "Workers matched to your clients' language, faith and gender preferences — helping you evidence Standard 1 on diversity.",
          },
        ],
      },
      {
        _type: "featureSplit",
        id: "accountability",
        eyebrow: "The thing you are actually weighing up",
        heading: "You stay accountable. We make that safe.",
        body:
          "Under the Aged Care Act 2024 our workers are treated as your workers, and you cannot contract out your responsibility. That is a real risk to hand to a subcontractor, so we make ours inspectable rather than asking you to take it on trust.",
        points: [
          "Worker screening evidence you can produce for the Commission",
          "Aged Care Code of Conduct training completed and recorded",
          "Incident reporting that flows into your process the same day",
          "Audit-ready records for every worker delivering your services",
          "Support for your obligation to notify the Commission of us",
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
        tone: "jade-tint",
        points: [
          "Clients or participants assessed for supports you cannot yet schedule",
          "Suburbs where you have clients but no workforce",
          "A service you would rather not build a team around",
          "Cultural or language needs your own workforce cannot meet",
          "Extra capacity without permanent headcount",
          "Cover while you recruit into a permanent role",
        ],
      },
      {
        _type: "faqAccordion",
        heading: "What providers ask us first",
        tone: "gold-tint",
        items: [
          {
            q: "Are you a registered provider?",
            a: "Not for aged care, and we do not need to be. As an associated provider we deliver services on behalf of registered providers. You hold the registration, the funding and the client relationship; we deliver an agreed scope under a written subcontract.",
          },
          {
            q: "Are you registered with the NDIS Commission?",
            a: "Not yet — our application is with the Commission and has not been granted. We will never claim otherwise, and you can check the register yourself. Until it is granted we work as a subcontractor to registered providers, and directly with self- and plan-managed participants on supports that do not require registration. We do not deliver supported independent living: since 1 July 2026 that requires registration however a plan is managed.",
          },
          {
            q: "Do we have to notify the Commission about you?",
            a: "Yes. Since 1 November 2025, registered providers must notify the Aged Care Quality and Safety Commission of their associated providers — at registration, at renewal, and whenever arrangements change. We will give you everything you need for that notification.",
          },
          {
            q: "Who is responsible if something goes wrong?",
            a: "You remain legally responsible — that cannot be contracted away, and we would be wary of any subcontractor who told you otherwise. What we can do is make sure you are never surprised: same-day incident notification, written reports within 24 hours, and records that stand up at audit.",
          },
          {
            q: "How do you handle worker screening?",
            a: "Our workers are treated as your workers under the Act, so they meet the same screening requirements. We verify at source before anyone delivers a service, track credentials to expiry, and stop anyone delivering if one lapses. You can request current evidence at any time.",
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
      "The associated provider relationship explained: the written agreement, worker screening, Code of Conduct, incident reporting, and the oversight evidence we give you.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "The arrangement",
        heading: "What subcontracting to us actually involves.",
        body:
          "Engaging an associated provider is a governance decision as much as a capacity one. This page sets out exactly what each side carries, so you can assess it properly rather than discovering the detail later.",
        primary: { href: "/contact", label: "Discuss a partnership" },
      },
      {
        _type: "richText",
        id: "model",
        heading: "The model, plainly",
        paragraphs: [
          "The Aged Care Act 2024 uses the term associated provider for an organisation that delivers funded aged care services on behalf of a registered provider. It applies where the subcontracted services appear on the Aged Care Service List.",
          "You hold the registration, the funding and the relationship with the older person. We deliver an agreed scope of services to them, using our own workers under our own supervision, and we are accountable to you under a written agreement.",
          "Critically, you cannot contract out your legal responsibility. Our workers are treated as your workers under the Act. That means your obligations around screening, the Code of Conduct and quality standards reach through us — and the Commission expects you to have effective mechanisms to maintain oversight.",
          "Everything below exists so that you can demonstrate that oversight without having to chase us for it.",
        ],
      },
      {
        _type: "stepProcess",
        heading: "How an arrangement starts",
        tone: "jade-tint",
        steps: [
          {
            title: "Scope conversation",
            body: "Which services, which regions, what volume, and any client needs that should shape who delivers them.",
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
            title: "You notify the Commission",
            body: "We provide the detail you need for the notification, and tell you promptly whenever something changes that affects it.",
          },
          {
            title: "Delivery and oversight",
            body: "Services delivered, records kept current, incidents reported same-day, and evidence available whenever you ask.",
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
          ["Relationship with the older person", "Holds it", "Delivers to them"],
          ["Legal responsibility for quality and safety", "Cannot be contracted out", "Accountable to you by agreement"],
          ["Notifying the Commission of the arrangement", "Makes the notification", "Provides the detail"],
          ["Worker screening", "Responsible under the Act", "Verifies at source, tracks to expiry"],
          ["Code of Conduct compliance", "Must take reasonable steps", "Trains and records"],
          ["Incident reporting to the Commission", "Reports", "Notifies you same-day, written report in 24 hours"],
          ["Day-to-day supervision of our workers", "Not required to", "Ours"],
        ],
        note:
          "General guidance, not legal advice, and not a substitute for the written agreement between us. Confirm your own obligations with the Aged Care Quality and Safety Commission.",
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
      "Domestic assistance for Support at Home and CHSP clients, and household tasks for NDIS participants — delivered by screened workers under our own supervision in Melbourne's north.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "What we deliver",
        heading: "A safe, clean home is what keeps someone living in it.",
        body:
          "Called domestic assistance under aged care and household tasks under the NDIS — it is the same work, and we deliver it the same way. The same worker back to the same home wherever it can be arranged, because nobody should have to let a stranger in every week.",
        primary: { href: "/contact", label: "Discuss a partnership" },
        secondary: {
          href: "/services/how-we-work-together",
          label: "How the arrangement works",
        },
      },
      {
        /* Scope is agreed per partner in writing. Check each item against the
           partner's own service definitions and the Aged Care Service List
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
          "Unaccompanied shopping, where it is part of the client's plan",
        ],
      },
      {
        _type: "featureSplit",
        id: "noticing",
        eyebrow: "More than cleaning",
        heading: "Often the person who sees the home most.",
        body:
          "A domestic assistance worker may be in a client's home more often than anyone else in their care team. We train our workers to notice what that makes visible, and to tell you.",
        tone: "gold-tint",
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
        heading: "What every worker has before they enter a client's home.",
        body: "Checked before first delivery, tracked to expiry, evidence available on request.",
        tone: "jade-tint",
        points: [
          "Worker screening as required under the Aged Care Act",
          "Aged Care Code of Conduct training completed and recorded",
          "Infection prevention and control",
          "Safe manual handling and safe use of cleaning products",
          "Dementia awareness",
          "Elder abuse awareness and reporting obligations",
        ],
        cta: { href: "/services/compliance", label: "Full compliance standard" },
      },
      {
        _type: "ctaBand",
        heading: "Clients waiting on domestic assistance?",
        body: "Tell us the suburbs and the number of visits, and anything about your clients that should shape who we send.",
        primaryLabel: "Discuss a partnership",
      },
    ],
  },

  {
    slug: "services/compliance",
    title: "How we evidence compliance",
    description:
      "Worker screening, Code of Conduct, incident reporting and audit-ready records — the evidence a registered provider needs to demonstrate oversight of an associated provider.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Governance",
        heading: "Built to be inspected.",
        body:
          "Our workers count as your workers under the Aged Care Act, and the Commission expects you to evidence oversight of us. Everything here exists so that you can, without having to chase us.",
        primary: { href: "/contact", label: "Request our governance pack" },
      },
      {
        _type: "featureSplit",
        id: "screening",
        eyebrow: "Screening and eligibility",
        heading: "Checked at source, before delivery.",
        body: "Against the issuing register where one exists — never against a scan someone sent us.",
        points: [
          "Worker screening as required under the Aged Care Act",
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
          "The Aged Care Code of Conduct applies to our workers through your registration. You must take reasonable steps to ensure compliance — here is how we make that demonstrable.",
        tone: "jade-tint",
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
          "We can also provide summary reporting across everyone delivering under your arrangement — useful when you are preparing for a site audit and need to demonstrate oversight of your associated providers.",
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
      "Workers matched to your clients' language, faith and gender preferences — helping registered providers evidence Standard 1 on diversity.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Where we are genuinely different",
        heading: "Your CALD clients, properly supported.",
        body:
          "Diversity is explicit in the strengthened Quality Standards, and it is usually hardest to evidence for clients whose language or faith your own workforce cannot match. Letting someone into your home every week is personal — this is the part of our service we built deliberately.",
        primary: { href: "/contact", label: "Talk to us about your clients" },
      },
      {
        _type: "richText",
        id: "why",
        heading: "Why this is worth solving properly",
        paragraphs: [
          "When an older person is tired, unwell or living with dementia, the effort of explaining their own household to a stranger is not small. A worker who wipes a halal kitchen with the wrong cloth, walks through the house in shoes, or moves a prayer mat to vacuum is not causing a minor inconvenience — for many people it is genuinely distressing, and it is what their family remembers.",
          "For a registered provider it is also an evidence problem. Standard 1 names diversity, and demonstrating you have met it for a client whose language nobody on your roster speaks is difficult.",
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
        tone: "gold-tint",
        points: [
          "Workers matched on language when the service is allocated, not on request",
          "A worker of the gender the household prefers, arranged at allocation",
          "Halal kitchens respected, including separate utensils and cleaning cloths",
          "Shoes off at the door, and household customs followed without being asked",
          "Prayer spaces, religious books and objects handled with care, or left alone",
          "Visits scheduled around prayer times and Ramadan",
          "Cultural safety training for every worker, not only new starters",
        ],
      },
      {
        /* ⚠️ UNVERIFIED CLAIM. The specific languages named below have not
           been confirmed against the current workforce, and the same list is
           asserted in content/pages/home.ts. A registered provider doing due
           diligence will ask, so either confirm the list or cut it — do not
           let it stand as a claim by default. Tracked in docs/ROADMAP.md
           Phase 4. The page deliberately does not publish a count. */
        _type: "richText",
        id: "languages",
        heading: "Languages our workers speak",
        tone: "jade-tint",
        paragraphs: [
          "Our workforce covers a number of community languages, including Arabic, Turkish, Urdu, Somali and Bengali.",
          "We will not publish a total, because a total is the least useful number here. Which language is actually available depends on the region, the service and the shift pattern — a provider can truthfully claim twenty languages and still have nobody available in your client's suburb on a Tuesday night.",
          "So we confirm the current list against your specific requirement instead. Tell us the language, the region and the pattern, and we will tell you whether we can match it consistently or not at all.",
        ],
      },
      {
        _type: "richText",
        id: "everyone",
        heading: "This is for every client, not only Muslim families",
        paragraphs: [
          "We are named for a concept from Islamic tradition and we understand Muslim households well. That is where our expertise started and we do not hide it.",
          "But the underlying skill — noticing what matters in someone's home and working around it rather than over it — applies to every client. A Greek grandmother, a Vietnamese father, an Aboriginal Elder, a same-sex couple who have had poor experiences before: the work is the same work.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Tell us about your clients.",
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
      "Showering, dressing, grooming and mobility support delivered in people's own homes across Melbourne's north — for aged care clients and NDIS participants.",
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
           is parked; see draftSectorPages in content/pages/sectors.ts. */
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
        heading: "What every worker has first.",
        body: "Verified at source, tracked to expiry, evidence available on request.",
        tone: "jade-tint",
        points: [
          "Certificate III in Individual Support, or actively working towards it",
          "Worker screening — aged care screening, NDIS Worker Screening Check, or both",
          "Aged Care Code of Conduct and NDIS Code of Conduct training, recorded",
          "NDIS Worker Orientation Module",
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
        tone: "gold-tint",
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
      "Support to get to appointments, shopping and social activities across Melbourne's north — for aged care clients and NDIS participants.",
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
        tone: "jade-tint",
        points: [
          "A current, valid driver licence, verified and re-checked",
          "Comprehensive motor insurance covering the carriage of clients",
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
        tone: "jade-tint",
        points: [
          "AHPRA registration verified at source and monitored for changes",
          "Medication endorsement recorded where held",
          "Worker screening as required under the Aged Care Act",
          "Immunisation status current",
          "Basic life support, manual handling and infection control",
          "Aged Care Code of Conduct training",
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
          "Workers matched on language, faith and gender preference",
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
