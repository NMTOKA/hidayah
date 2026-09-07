import type { PageDoc } from "@/lib/content/types";

/* TODO — PLACEHOLDER STATISTICS. Replace with Hidayah's real figures
   before launch. Publishing invented numbers on an aged care site is a
   trust problem, and where they touch registration, a compliance one. */
export const homePage: PageDoc = {
  slug: "",
  title: "Hidayah Health Care Australia — Guided by care",
  description:
    "Aged care, disability and NDIS support delivered with respect for who you are. Support at Home, CHSP, private care and healthcare staffing across Australia.",
  blocks: [
    {
      _type: "hero",
      eyebrow: "Aged care · Disability & NDIS · Healthcare staffing",
      heading: "Care that respects who you are.",
      body:
        "Hidayah means guidance. Working out what support you can get — and who should provide it — is confusing. We'll walk you through it in plain language, then deliver care that fits your life, your family and your faith.",
      primary: { href: "/contact", label: "Book a free consultation" },
      secondary: { href: "/aged-care", label: "Explore aged care" },
    },
    {
      _type: "statBand",
      stats: [
        { value: "—", label: "People supported each week" },
        { value: "—", label: "Care and support workers" },
        { value: "—", label: "Languages spoken by our team" },
        { value: "—", label: "Locations across Australia" },
      ],
    },
    {
      _type: "serviceGrid",
      id: "help",
      heading: "How we can help",
      intro:
        "Three ways we work — with older people and their families, with NDIS participants, and with the organisations who need qualified care staff.",
      cards: [
        {
          audience: "For older people & families",
          title: "Aged care at home",
          href: "/aged-care",
          description:
            "Support at Home, CHSP and private care. Help with personal care, housework, nursing, allied health and getting out into the community.",
        },
        {
          audience: "For NDIS participants",
          title: "Disability & NDIS support",
          href: "/disability-ndis",
          description:
            "Daily living support, community access and supported independent living, delivered by workers who are matched to you.",
        },
        {
          audience: "For providers & facilities",
          title: "Healthcare staffing",
          href: "/for-providers",
          description:
            "Registered nurses, enrolled nurses, AINs, support workers and allied health professionals — for a single shift or an ongoing contract.",
        },
      ],
    },
    {
      _type: "featureSplit",
      id: "cultural",
      eyebrow: "What makes us different",
      heading: "Care that already understands your household.",
      body:
        "Most providers treat culture as a box to tick at intake. We build it into the care plan. That means you are not explaining yourself every time a new worker walks through the door — and it applies to every family we support, whatever their background.",
      tone: "gold-tint",
      points: [
        "Halal meal preparation, and respect for how your kitchen is run",
        "Prayer times and direction accommodated in the care schedule",
        "Gender-matched personal care, arranged as the default and not on request",
        "Support workers who speak your language — Arabic, Turkish, Urdu, Somali, Bengali and more",
        "Care plans that account for Ramadan, Eid and other observances",
        "Culturally aware palliative and end-of-life support, with family involved",
      ],
      cta: {
        href: "/aged-care/culturally-responsive-care",
        label: "Read about culturally responsive care",
      },
    },
    {
      _type: "stepProcess",
      heading: "Getting started is simpler than it looks",
      intro:
        "Most people come to us unsure whether they even qualify. That first conversation is free, and there is no obligation.",
      steps: [
        { title: "Talk to us", body: "Tell us what is going on at home. We'll explain what support exists and what you are likely to be eligible for." },
        { title: "Get assessed", body: "For government-funded care you'll need an assessment through My Aged Care or the NDIS. We'll help you arrange it." },
        { title: "Plan your care", body: "We sit down with you and your family to design a plan around your routine, your preferences and your budget." },
        { title: "Start support", body: "Your workers are matched to you and introduced properly. We check in regularly and adjust as things change." },
      ],
    },
    {
      _type: "ctaBand",
      heading: "Not sure where to start?",
      body: "Have a free, no-obligation conversation with someone who knows the system. We'll tell you what you're entitled to, even if that turns out not to be us.",
    },
  ],
};
