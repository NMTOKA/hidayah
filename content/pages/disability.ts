import type { PageDoc } from "@/lib/content/types";

export const disabilityPages: PageDoc[] = [
  {
    slug: "disability-ndis",
    title: "Disability and NDIS support",
    description:
      "NDIS-funded daily living support, community access and supported independent living, delivered by workers matched to you.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "For NDIS participants and their families",
        heading: "Support built around your goals, not our roster.",
        body:
          "Your plan is yours. Our job is to deliver the supports in it well, with workers you actually get on with, and to be straightforward about what we can and cannot do.",
        primary: { href: "/contact", label: "Enquire about NDIS support" },
        secondary: { href: "/disability-ndis/participants", label: "What we provide" },
      },
      {
        _type: "serviceGrid",
        id: "audience",
        heading: "Who you are",
        cards: [
          {
            audience: "Participants and families",
            title: "For participants",
            href: "/disability-ndis/participants",
            description:
              "Daily living support, community access, supported independent living and short-term accommodation.",
          },
          {
            audience: "Coordinators and plan managers",
            title: "For coordinators & plan managers",
            href: "/disability-ndis/coordinators",
            description:
              "Capacity, referral turnaround, reporting and how we handle a referral that does not fit us.",
          },
        ],
      },
      {
        _type: "featureSplit",
        id: "supports",
        eyebrow: "What we deliver",
        heading: "The supports we are set up to do well.",
        body:
          "We would rather be genuinely good at a defined set of supports than list everything and stretch.",
        tone: "jade-tint",
        points: [
          "Assistance with daily personal activities",
          "Assistance with household tasks",
          "Community and social participation",
          "Supported Independent Living (SIL)",
          "Short term accommodation and respite",
          "Support coordination",
          "Transport to appointments, work and activities",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Have a plan and need a provider?",
        body: "Send us the supports you need and your location. We will tell you within two business days whether we have capacity — including when the answer is no.",
      },
    ],
  },

  {
    slug: "disability-ndis/participants",
    title: "NDIS support for participants",
    description:
      "Daily living support, community access and supported independent living. Choose your workers, set your schedule, change it when you need to.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "For participants",
        heading: "You choose the people who come into your home.",
        body:
          "Worker matching is not an afterthought. You meet a worker before they start, and if the match is wrong you tell us and we change it — without you having to justify why.",
        primary: { href: "/contact", label: "Talk to us about your plan" },
      },
      {
        _type: "featureSplit",
        id: "daily",
        eyebrow: "Everyday support",
        heading: "Help with the things that make a day work.",
        body: "How much or how little is entirely up to you and what your plan funds.",
        points: [
          "Personal care — showering, dressing, grooming, continence support",
          "Meal preparation and support with eating",
          "Household tasks — cleaning, laundry, shopping",
          "Getting to work, study, appointments and social activities",
          "Building skills for living more independently",
          "Overnight and 24-hour support where your plan funds it",
        ],
      },
      {
        _type: "stepProcess",
        heading: "Starting with us",
        tone: "gold-tint",
        steps: [
          {
            title: "Tell us what you need",
            body: "Your supports, your location, your plan management type. No obligation and no pressure.",
          },
          {
            title: "We check capacity honestly",
            body: "If we do not have the right worker in your area, we say so rather than take the referral and hope.",
          },
          {
            title: "Meet your worker",
            body: "You meet them before they start. If it is not right, you say so and we find someone else.",
          },
          {
            title: "Service agreement and start",
            body: "Everything in writing — supports, rates, hours, cancellation terms — before anyone begins.",
          },
        ],
      },
      {
        _type: "faqAccordion",
        heading: "Common questions",
        items: [
          {
            q: "Do you take self-managed and plan-managed participants?",
            a: "Yes, and agency-managed. Tell us how your plan is managed and we will explain how invoicing works for your situation.",
          },
          {
            q: "What if I do not get on with my worker?",
            a: "Tell us and we will change them. You do not need to explain yourself and it will not affect your service in any other way.",
          },
          {
            q: "Can I have the same worker every time?",
            a: "That is what we aim for, because consistency matters. We will be honest about how achievable it is in your area before you commit.",
          },
          {
            q: "How do I make a complaint?",
            a: "Tell us directly and we will act on it. You can also go straight to the NDIS Quality and Safeguards Commission at any time — you do not have to come to us first. See our feedback and complaints page.",
          },
        ],
      },
      {
        _type: "ctaBand",
        heading: "Ready to talk?",
        body: "Tell us your supports and your suburb. We will give you a straight answer about capacity within two business days.",
      },
    ],
  },

  {
    slug: "disability-ndis/coordinators",
    title: "For support coordinators and plan managers",
    description:
      "Referral turnaround within two business days, honest capacity answers, and reporting that does not need chasing.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "For support coordinators and plan managers",
        heading: "A straight answer on capacity, within two business days.",
        body:
          "You have been let down by providers who accept a referral and then cannot staff it. We would rather decline quickly than hold a participant in limbo.",
        primary: { href: "/refer", label: "Send a referral" },
      },
      {
        _type: "featureSplit",
        id: "commitments",
        eyebrow: "What you can expect",
        heading: "The things coordinators tell us they actually need.",
        body:
          "None of this is remarkable. It is simply what a reliable provider relationship looks like.",
        tone: "jade-tint",
        points: [
          "A yes or no on capacity within two business days — including a clear no",
          "A named contact who knows the participant, not a general inbox",
          "Service agreements issued promptly and written in plain language",
          "Incident reporting that reaches you the same day",
          "Progress reporting you do not have to chase",
          "Honest escalation when a support is not working, before it becomes a crisis",
        ],
      },
      {
        _type: "richText",
        id: "match",
        heading: "When we are not the right fit",
        paragraphs: [
          "We will tell you when a referral is outside what we do well — a support type we are not set up for, a location where we cannot staff consistently, or a complexity level that needs a specialist provider.",
          "Where we can, we will point you towards someone who can help. A referral we decline quickly is more useful to you than one we accept and mishandle.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Send us a referral",
        body: "Supports required, location, plan management type and timeframe. We will come back to you within two business days.",
        primaryHref: "/refer",
        primaryLabel: "Send a referral",
      },
    ],
  },
];
