import type { PageDoc } from "@/lib/content/types";
import { site } from "@/lib/site";

/**
 * Homepage — for registered NDIS providers.
 *
 * The reader is a manager at a registered provider weighing up whether
 * to subcontract delivery to us. Their real question is not "can you
 * fill a gap" but "if I subcontract to you, am I taking on a compliance
 * problem" — because the supports are delivered against their
 * registration and they must be able to evidence oversight of us.
 *
 * Dec 2026: repositioned to NDIS only. Nothing on this page should imply
 * aged care delivery of any kind.
 *
 * The band under the hero carries process commitments rather than
 * statistics. See the note on that block before changing it.
 */
export const homePage: PageDoc = {
  slug: "",
  title: "Hidayah Care Australia — Guided by care",
  description:
    "We deliver household tasks, personal care and community access on behalf of registered NDIS providers in Melbourne's north — and directly for self- and plan-managed participants.",
  blocks: [
    {
      _type: "hero",
      eyebrow: "NDIS supports · Melbourne's north",
      heading: "Support you can account for.",
      body:
        "We deliver NDIS supports on your behalf, under a written subcontract, using our own workers under our own supervision. You keep the registration, the funding and the participant relationship. Our job is to make the delivery straightforward to oversee — screening and training evidenced before a first shift, incidents reported the same day, and records you can produce for an auditor.",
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
        "Three supports, in people's own homes and communities. A narrow range delivered consistently, rather than a wide one delivered unreliably.",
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
            "Showering, dressing, grooming and mobility support — gender-matched from the start, so nobody has to ask.",
        },
        {
          audience: "NDIS",
          title: "Community access",
          href: "/services/community-access",
          description:
            "Appointments, shopping and social participation — the things people stop doing when getting there gets hard.",
        },
        {
          audience: "Where we differ",
          title: "Culturally responsive care",
          href: "/services/culturally-responsive-care",
          description:
            "Workers will be matched to your participants' language, faith and gender preferences at allocation, not left to the shift.",
        },
      ],
    },
    {
      _type: "featureSplit",
      id: "accountability",
      eyebrow: "The thing you are actually weighing up",
      heading: "You stay accountable. We make that safe.",
      body:
        "Subcontracting delivery does not move your accountability. The supports are still delivered against your registration, and you cannot contract out your responsibility. That is a real risk to hand to a subcontractor — so rather than ask you to take it on trust, we make ours inspectable.",
      points: [
        "Worker screening evidence you can produce for an auditor",
        "NDIS Code of Conduct training completed and recorded",
        "Incident reporting that reaches you the same day, in writing within 24 hours",
        "Audit-ready records for everyone delivering your supports",
        "Registers you can inspect, rather than a policy document",
        "A written agreement that allocates compliance obligations explicitly",
      ],
      cta: { href: "/services/compliance", label: "How we evidence compliance" },
    },
    {
      _type: "featureSplit",
      id: "cultural",
      eyebrow: "Where we are genuinely different",
      heading: "Your CALD participants, properly supported.",
      body:
        "Culturally safe support is your obligation under the NDIS Practice Standards, and it is hardest to deliver for participants whose language or faith your own workforce cannot match. Letting someone into your home every week is personal. This is the part of our service we built deliberately.",
      tone: "warm",
      /* The first point used to name five community languages — Arabic,
         Turkish, Urdu, Somali, Bengali. None had been confirmed against
         the workforce, and a registered provider doing due diligence
         asks. Cut rather than restated: what is claimed now is the
         allocation process, which is true today and is what actually
         distinguishes the service. Do not put a language list back
         without a roster to evidence it. */
      points: [
        "A worker who speaks your participant's language where we can match it — and a straight no where we cannot",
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
          body: "Which suburbs, how many visits, and any participant needs that should shape who delivers them.",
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
          body: "Supports delivered, records kept current, incidents reported the same day, evidence available whenever you ask.",
        },
      ],
    },
    {
      _type: "richText",
      id: "participants",
      heading: "An NDIS participant, or a family member?",
      tone: "tint",
      paragraphs: [
        "Most of this site is written for the organisations who subcontract delivery to us. If you are a participant or a family member, you do not need any of that.",
        `If your plan is self-managed or plan-managed you can come to us directly. Call us on ${site.phone} and tell us what is hard at the moment, or read the page written for you.`,
      ],
    },
    {
      _type: "ctaBand",
      heading: "Participants waiting on support?",
      body:
        "Tell us the suburbs and the pattern. We will tell you honestly what we can deliver — including when the answer is no.",
      primaryLabel: "Discuss a partnership",
    },
  ],
};
