import type { PageDoc } from "@/lib/content/types";

/**
 * NDIS — participant-facing.
 *
 * ⚠️ The only cluster on this site written for the person receiving
 * support rather than the organisation buying it. Everything else speaks
 * to a manager at a registered provider. Here the reader is a participant,
 * a family member or a support coordinator, so: short sentences, no
 * procurement vocabulary, no "capacity" or "delivery partner", and plain
 * answers about money and rights.
 *
 * Two hard constraints on this copy, both verified October 2026:
 *
 *  1. Our NDIS registration is an APPLICATION, not a registration. Nothing
 *     here may state or imply otherwise. We work with self-managed and
 *     plan-managed participants, which does not require registration for
 *     the supports listed below.
 *
 *  2. NO SUPPORTED INDEPENDENT LIVING. Since 1 July 2026 SIL requires
 *     registration regardless of how a plan is managed, and the transition
 *     pathway covers only providers already delivering SIL before that
 *     date. Our ABN dates from 18 August 2026, so it cannot apply to us.
 *     The SIL page is written and parked in `draftServicePages` until the
 *     Commission grants registration group 0138.
 */
export const ndisPages: PageDoc[] = [
  {
    slug: "ndis/for-participants",
    title: "NDIS support for participants and families",
    description:
      "Household tasks, personal care and community access for NDIS participants in Melbourne's north. For self-managed and plan-managed participants, with workers matched to your language and preferences. First workers start January 2027.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "For NDIS participants and families",
        heading: "Support that fits how you actually live.",
        body:
          "We help with the house, with personal care, and with getting out and about. You choose who comes, when they come, and what they do. If you are self-managed or plan-managed, you can come to us directly.",
        primary: { href: "/contact", label: "Ask us a question" },
        secondary: {
          href: "/services/culturally-responsive-care",
          label: "If language or faith matters to you",
        },
      },
      {
        _type: "serviceGrid",
        id: "what",
        heading: "What we can help with",
        intro:
          "Tell us what is hard at the moment. We will tell you honestly whether we are the right fit.",
        cards: [
          {
            audience: "Around the house",
            title: "Household tasks",
            href: "/services/domestic-assistance",
            description:
              "Cleaning, laundry, changing the bed, keeping the kitchen and bathroom safe to use.",
          },
          {
            audience: "Day to day",
            title: "Personal care",
            href: "/services/personal-care",
            description:
              "Showering, dressing, grooming and getting moving — at your pace, the way you prefer it done.",
          },
          {
            audience: "Out and about",
            title: "Community access",
            href: "/services/community-access",
            description:
              "Appointments, shopping, visiting people, and the things you have stopped doing because getting there is hard.",
          },
        ],
      },
      {
        _type: "richText",
        id: "managed",
        heading: "Can you use us? It depends how your plan is managed",
        tone: "tint",
        paragraphs: [
          "If your plan is self-managed, you choose any provider you like. You can use us directly.",
          "If your plan is plan-managed, your plan manager pays our invoices and you can use us directly for the supports listed above.",
          "If your plan is NDIA-managed, you need a registered provider. Our registration application is with the NDIS Quality and Safeguards Commission and has not been granted yet, so for now we cannot work with you directly — but we may already be delivering support on behalf of a registered provider you use. Ask them, or ask us and we will tell you straight.",
          "We do not provide Supported Independent Living. Since 1 July 2026 that requires registration no matter how a plan is managed, and ours is not granted yet. If someone tells you otherwise about any provider, check the NDIS Commission's register.",
        ],
      },
      {
        _type: "featureSplit",
        id: "difference",
        eyebrow: "What you can expect",
        heading: "The things people tell us went wrong somewhere else.",
        body:
          "None of this is remarkable. It is just what support should be, and it is what we hold ourselves to.",
        points: [
          "The same worker wherever we can — not a different person every week",
          "If your worker cannot make it, you hear from us before the visit, not after",
          "A worker who speaks your language where we can arrange it — and a straight answer where we cannot",
          "A man or a woman for personal care, as you prefer, arranged from the start so you never have to ask",
          "We work to your routine. You should not have to fit around ours",
          "If something is not right, say so and we fix it. No awkwardness",
        ],
      },
      {
        _type: "richText",
        id: "money",
        heading: "What it costs",
        paragraphs: [
          "We charge within the NDIS Pricing Arrangements and Price Limits — the price list the NDIA publishes. We will never charge you more than the limit for a support, and we will give you our rates in writing before anything starts.",
          "You pay from your NDIS plan, not out of your own pocket, for supports your plan funds. If we think something you are asking for is not fundable under your plan, we will tell you before we do it rather than after.",
          "There is no charge for the first conversation, and no obligation at the end of it.",
        ],
      },
      {
        _type: "stepProcess",
        heading: "How to start",
        intro: "No forms to fill in before you have spoken to a person.",
        steps: [
          {
            title: "Call or email us",
            body: "Tell us what you need help with, where you live, and anything that matters about who comes into your home.",
          },
          {
            title: "We tell you honestly if we fit",
            body: "Including when we do not. If we cannot cover your area reliably, or you need a registered provider, we will say so.",
          },
          {
            title: "We meet before anything starts",
            body: "You meet the worker. If it is not a good match, you say so and we find someone else. That is not a difficult conversation to have with us.",
          },
          {
            title: "Support starts, and we check in",
            body: "We ask how it is going, early and then regularly, because problems are easier to fix before they settle in.",
          },
        ],
      },
      {
        _type: "featureSplit",
        id: "rights",
        eyebrow: "Your rights",
        heading: "Things we will never make hard.",
        body:
          "You do not have to be grateful for support you are entitled to, and complaining will never affect the support you get from us.",
        tone: "warm",
        points: [
          "You can change your worker, at any time, without explaining why",
          "You can stop using us, at any time. Our agreement will say how much notice, and it will be reasonable",
          "You can have a family member, friend or advocate speak for you",
          "You can ask for an interpreter and we arrange it at no cost to you",
          "You can complain to us, or straight to the NDIS Quality and Safeguards Commission on 1800 035 544 — you do not have to come to us first",
          "You can ask what information we hold about you, and we will tell you",
        ],
        cta: {
          href: "/legal/feedback-and-complaints",
          label: "How complaints work",
        },
      },
      {
        _type: "ctaBand",
        heading: "Want to talk it through?",
        body:
          "Call us and tell us what is hard at the moment. If we are not the right fit we will say so, and point you somewhere better if we can.",
        primaryLabel: "Get in touch",
      },
    ],
  },
];
