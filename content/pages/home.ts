import type { PageDoc } from "@/lib/content/types";

/**
 * Homepage — B2B.
 *
 * The audience is a facility manager or care manager who is short-staffed
 * this week, not a family looking for care. Every claim here has to survive
 * a buyer who has been let down by agencies before.
 *
 * TODO: the stat band renders em-dashes until real figures exist. Do not
 * invent them — this audience checks.
 */
export const homePage: PageDoc = {
  slug: "",
  title: "Hidayah Care Australia — Guided by care",
  description:
    "Nurses and care staff for Victorian aged care facilities. Credentialed before their first shift, matched to your residents, and the same faces back next week.",
  blocks: [
    {
      _type: "hero",
      eyebrow: "Aged care staffing · Victoria",
      heading: "The same faces back next week.",
      body:
        "Agency staffing has a reputation problem and most of it is deserved. A different worker every shift costs you more than the hourly rate — in handover time, in resident distress, and in the risk that someone misses something. We roster the same people back to the same facility wherever we can.",
      primary: { href: "/contact", label: "Discuss a partnership" },
      secondary: { href: "/staffing/credentialing", label: "How we credential" },
    },
    {
      _type: "statBand",
      stats: [
        { value: "—", label: "Nurses and care staff on our books" },
        { value: "—", label: "Facilities we staff in Victoria" },
        { value: "—", label: "Languages spoken by our workers" },
        { value: "—", label: "Average fill time for a short-notice shift" },
      ],
    },
    {
      _type: "serviceGrid",
      id: "who",
      heading: "What we deliver",
      intro:
        "Credentialed before a first shift, not after it. You can request current evidence for any worker we have sent you.",
      cards: [
        {
          audience: "Clinical",
          title: "Registered & Enrolled Nurses",
          href: "/staffing/nurses",
          description:
            "AHPRA registration verified at source and monitored for changes. Medication endorsement recorded where held.",
        },
        {
          audience: "Direct care",
          title: "AINs & personal care workers",
          href: "/staffing/care-staff",
          description:
            "Certificate III qualified or working towards it, with manual handling, infection control and dementia care current.",
        },
        {
          audience: "What makes us different",
          title: "Culturally matched staff",
          href: "/staffing/culturally-matched-staff",
          description:
            "Workers matched to your residents' language, faith and gender preferences — at the point of allocation, not on request.",
        },
      ],
    },
    {
      _type: "featureSplit",
      id: "cultural",
      eyebrow: "Where we are genuinely different",
      heading: "Your CALD residents, properly supported.",
      body:
        "Standard 1 of the strengthened Quality Standards makes diversity your obligation, and it is usually hardest to meet at 3am with an agency worker who has never met the resident. This is the part of our workforce we have built deliberately.",
      tone: "gold-tint",
      points: [
        "Workers who speak your residents' languages — Arabic, Turkish, Urdu, Somali, Bengali and more",
        "Gender-matched personal care arranged at allocation, not left to the shift",
        "Halal food handling understood, including why separate utensils matter",
        "Staff who can support prayer and observance without being asked how",
        "Ramadan rostering that accounts for changed meal and medication timing",
        "Culturally aware support at end of life, where families are most exposed",
      ],
      cta: {
        href: "/staffing/culturally-matched-staff",
        label: "How cultural matching works",
      },
    },
    {
      _type: "stepProcess",
      heading: "How a booking works",
      intro:
        "No portal to learn and no account manager you never reach. Tell us the gap, we tell you honestly whether we can cover it.",
      steps: [
        {
          title: "Tell us the gap",
          body: "The shift pattern, the setting and any resident needs that affect who we should send.",
        },
        {
          title: "We answer honestly",
          body: "Including when the answer is no. A quick no is more useful to you than a fill we cannot sustain.",
        },
        {
          title: "We match, not just fill",
          body: "Skills, location, language and gender preference. Wherever possible, someone who has worked your floor before.",
        },
        {
          title: "You hear from us first",
          body: "If anything goes wrong on our shift, you hear it from us the same day — not at your next audit.",
        },
      ],
    },
    {
      _type: "ctaBand",
      heading: "Struggling with a roster line you cannot fill?",
      body:
        "Tell us the shift pattern and where you are. We will tell you honestly what we can cover consistently in your area.",
      primaryLabel: "Discuss a partnership",
    },
  ],
};
