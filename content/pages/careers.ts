import type { PageDoc } from "@/lib/content/types";

export const careerPages: PageDoc[] = [
  {
    slug: "careers",
    title: "Careers",
    description:
      "Disability support work in Melbourne's north. Paid weekly, rostered fairly, and matched to where you actually want to work.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Work with us",
        heading: "Care work is hard enough without a bad employer.",
        body:
          "Late pay, shifts cancelled with no notice, being sent somewhere you have never been with no handover — none of that is inevitable, and none of it happens here.",
        primary: { href: "/careers/jobs", label: "See open roles" },
        secondary: { href: "/careers/register", label: "Register your interest" },
      },
      {
        _type: "serviceGrid",
        id: "start",
        heading: "Where to start",
        cards: [
          {
            title: "Find a job",
            href: "/careers/jobs",
            description: "Browse current openings by role, location and employment basis.",
          },
          {
            title: "Register with us",
            href: "/careers/register",
            description:
              "Not ready to apply for something specific? Register and we will contact you when something fits.",
          },
          {
            title: "Why work with Hidayah",
            href: "/careers/why-hidayah",
            description: "Pay, rostering, training and what we actually commit to.",
          },
        ],
      },
      {
        _type: "featureSplit",
        id: "who",
        eyebrow: "Who we hire",
        heading: "Roles we recruit for.",
        body: "We deliver household tasks, personal care and community access to NDIS participants in their own homes in Melbourne's north, so that is who we hire for now. If you work in another part of the sector, register anyway — we plan to add more supports.",
        tone: "tint",
        points: [
          "Domestic assistance workers — cleaning, laundry and household tasks",
          "People who speak a community language as well as English",
          "Workers who live in or near Melbourne's northern suburbs",
          "People who take pride in doing a job properly in someone's home",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Nothing advertised right now?",
        body: "Register anyway. We look at registrations first when a role opens, and we would rather know you before we need you.",
        primaryHref: "/careers/register",
        primaryLabel: "Register with us",
      },
    ],
  },

  {
    slug: "careers/why-hidayah",
    title: "Why work with Hidayah",
    description:
      "Paid weekly, rosters you can plan a life around, training paid at your hourly rate, and a real person answering the phone.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Why work with us",
        heading: "The things that actually make a job liveable.",
        body:
          "You already know what the work involves. What varies between employers is whether you get paid on time, whether your roster is predictable, and whether anyone picks up the phone at 6am.",
        primary: { href: "/careers/jobs", label: "See open roles" },
      },
      {
        _type: "featureSplit",
        id: "commitments",
        eyebrow: "What we commit to",
        heading: "In writing, not as a slogan.",
        body: "If we fail on any of these, tell us and we will fix it.",
        points: [
          "Paid weekly, on time, at or above the relevant award",
          "Your roster published in advance so you can plan around it",
          "Shifts not cancelled at the last minute without payment",
          "Mandatory training paid at your hourly rate — your time is not free",
          "A real person on the phone, including outside business hours",
          "Travel between clients paid, not absorbed",
          "Say no to a shift without it affecting what you are offered next",
        ],
      },
      {
        _type: "featureSplit",
        id: "belonging",
        eyebrow: "Who works here",
        heading: "A workforce that reflects the people we support.",
        /* Was "our multilingual staff are central to how we deliver
           care" — the same unevidenced workforce claim that was cut
           from the home and services pages, just in prose. Reworded to
           what we can stand behind: how the skill is treated when
           someone has it. */
        body:
          "Language is a professional skill here, not a diversity statistic. If you speak a community language, it is something we pay attention to and actively look for — and it is recorded against your name, so it is there when a participant needs it matched.",
        tone: "warm",
        points: [
          "Prayer time and prayer space respected during shifts",
          "Rostering that accommodates Ramadan and religious observances",
          "Community languages treated as a professional skill",
          "Gender preferences respected when visits are allocated",
          "Cultural safety training for every worker, not only new starters",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Ready to apply?",
        body: "Browse open roles, or register and we will contact you when something suits.",
        primaryHref: "/careers/jobs",
        primaryLabel: "See open roles",
      },
    ],
  },
];
