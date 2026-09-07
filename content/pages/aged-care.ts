import type { PageDoc } from "@/lib/content/types";

/**
 * Aged care cluster.
 *
 * Regulatory facts used here, verified September 2026:
 *  - Support at Home replaced Home Care Packages and STRC on 1 Nov 2025
 *  - Eight classification levels, roughly $11k to $78k per year
 *  - Quarterly budgets, not annual lump sums
 *  - Clinical care is fully government funded
 *  - Government price caps on every service from 1 July 2026
 *  - Personal care fully government funded, no co-contribution, from 1 Oct 2026
 *  - CHSP continues as the entry-level program
 *  - Aged Care Act 2024 and the seven strengthened Quality Standards
 *    apply from 1 Nov 2025
 *
 * Do not edit these figures without checking health.gov.au — publishing
 * an out-of-date funding claim on an aged care site is a compliance risk,
 * not just an accuracy one.
 */

export const agedCarePages: PageDoc[] = [
  {
    slug: "aged-care",
    title: "Aged care at home",
    description:
      "Support at Home, CHSP and private aged care across Australia. We explain what you're entitled to in plain language, then deliver care that fits your life.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "For older people and their families",
        heading: "Help at home, without the runaround.",
        body:
          "Most people come to us confused about which program they qualify for, how much it costs, " +
          "and who is supposed to organise it. That is fair — the system changed substantially in " +
          "November 2025. We will explain your options honestly and help you get assessed, whether " +
          "or not you end up choosing us.",
        primary: { href: "/contact", label: "Book a free consultation" },
        secondary: { href: "/aged-care/support-at-home", label: "Understand Support at Home" },
      },
      {
        _type: "serviceGrid",
        id: "programs",
        heading: "Three ways aged care at home is funded",
        intro:
          "Which one applies to you depends on how much help you need and what an assessor has approved. You do not have to work this out on your own.",
        cards: [
          {
            audience: "Government funded",
            title: "Support at Home",
            href: "/aged-care/support-at-home",
            description:
              "The main program since November 2025. Eight funding levels based on your assessed needs, with clinical care fully covered by the government.",
          },
          {
            audience: "Government funded",
            title: "Commonwealth Home Support (CHSP)",
            href: "/aged-care/chsp",
            description:
              "Entry-level help — usually one or two services a week. Cleaning, transport, meals, a shower, some social contact.",
          },
          {
            audience: "Self funded",
            title: "Private care",
            href: "/aged-care/private-care",
            description:
              "Pay privately and start now. No assessment, no waiting list, no cap on hours. Often used while a government assessment is pending.",
          },
        ],
      },
      {
        _type: "featureSplit",
        id: "support",
        eyebrow: "What we actually do",
        heading: "The everyday things that keep you at home.",
        body:
          "Support is built around your routine rather than a service menu. Most people start with one or two things and add more as needs change.",
        tone: "jade-tint",
        points: [
          "Personal care — showering, dressing, grooming, continence support",
          "Around the house — cleaning, laundry, changing linen, shopping",
          "Meals — preparation, and support with eating and nutrition",
          "Nursing — wound care, medication support, diabetes and continence management",
          "Allied health — physiotherapy, occupational therapy, podiatry, dietetics",
          "Getting out — transport to appointments, shopping and social activities",
          "Respite so that a family carer can rest",
        ],
      },
      {
        _type: "featureSplit",
        id: "cultural",
        eyebrow: "What makes us different",
        heading: "Care that already understands your household.",
        body:
          "Most providers treat culture as a question at intake. We build it into the care plan, so you are not explaining yourself each time a new worker arrives.",
        tone: "gold-tint",
        points: [
          "Halal meal preparation, and respect for how your kitchen is run",
          "Prayer times and direction accommodated in the schedule",
          "Gender-matched personal care arranged as the default, not on request",
          "Workers who speak your language — Arabic, Turkish, Urdu, Somali, Bengali and more",
          "Care plans that account for Ramadan, Eid and other observances",
          "Culturally aware palliative care, with family properly involved",
        ],
        cta: {
          href: "/aged-care/culturally-responsive-care",
          label: "Read about culturally responsive care",
        },
      },
      {
        _type: "stepProcess",
        heading: "How people usually get started",
        intro:
          "For government-funded care you will need an assessment. We can help you arrange one, and we can start privately in the meantime if you need help now.",
        steps: [
          {
            title: "Call us",
            body: "Tell us what is happening at home. We will tell you which program is likely to fit and roughly how long it takes.",
          },
          {
            title: "Register with My Aged Care",
            body: "This is the government's front door. We can sit with you while you do it, or do it with you over the phone.",
          },
          {
            title: "Get assessed",
            body: "An assessor visits and works out what you need. They decide your classification level — we do not.",
          },
          {
            title: "Choose a provider and start",
            body: "You choose who delivers your care. If that is us, we design the plan with you and introduce your workers properly.",
          },
        ],
      },
      {
        _type: "faqAccordion",
        heading: "Questions people ask us first",
        items: [
          {
            q: "How long does an assessment take?",
            a: "Waiting times vary by region and by how urgent your situation is. Ring My Aged Care on 1800 200 422, or call us and we will help you register. If you need help before an assessment comes through, private care can start straight away.",
          },
          {
            q: "What happened to Home Care Packages?",
            a: "Home Care Packages and the Short-Term Restorative Care Programme were replaced by Support at Home on 1 November 2025. If you had a package before that date, transition arrangements apply — call us and we will explain what changed for you specifically.",
          },
          {
            q: "Do I have to pay for clinical care?",
            a: "No. Under Support at Home, clinical care such as nursing and allied health is fully funded by the government. From 1 October 2026, personal care is also fully funded with no co-contribution.",
          },
          {
            q: "Can I change providers?",
            a: "Yes. Your funding follows you, not your provider. You are entitled to change, and you do not need to justify the decision to anyone.",
          },
          {
            q: "What if I only need a little help?",
            a: "That is what CHSP is for — usually one or two services a week. Most people accessing CHSP are not receiving daily care.",
          },
        ],
      },
      {
        _type: "ctaBand",
        heading: "Not sure which program applies to you?",
        body:
          "Have a free, no-obligation conversation with someone who knows the system. We will tell you what you are likely to be entitled to, even if that turns out not to be us.",
      },
    ],
  },

  {
    slug: "aged-care/support-at-home",
    title: "Support at Home",
    description:
      "Support at Home replaced Home Care Packages in November 2025. Eight funding levels, quarterly budgets, and clinical care fully covered. Here's how it actually works.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Government funded aged care",
        heading: "Support at Home, explained properly.",
        body:
          "Support at Home replaced Home Care Packages on 1 November 2025. It funds more, it is assessed differently, and the money now arrives quarterly rather than as an annual pot. Here is what that means in practice.",
        primary: { href: "/contact", label: "Talk to someone about your situation" },
      },
      {
        _type: "richText",
        id: "what",
        heading: "What changed in November 2025",
        paragraphs: [
          "The old system had four package levels. Support at Home has eight classification levels, so funding tracks assessed need much more closely — there is far less of the old problem where someone sat on a level that did not really fit them.",
          "Budgets are now released quarterly rather than as one annual amount. This was a deliberate change: under the old system, annual funds could sit unspent or be eroded by management fees before they reached anyone's care.",
          "Clinical care — nursing, allied health, wound and medication management — is fully funded by the government for the first time. It does not come out of your budget and you do not co-contribute towards it.",
          "From 1 July 2026, government price caps apply to every Support at Home service, so what a provider may charge for a given service is capped. From 1 October 2026, personal care is also fully government funded with no co-contribution at all.",
        ],
      },
      {
        _type: "pricingTable",
        id: "levels",
        heading: "The eight classification levels",
        intro:
          "Your assessor decides your level — a provider cannot. Funding runs from roughly $11,000 a year at the lowest classification to roughly $78,000 at the highest, released to you in quarterly budgets.",
        tone: "jade-tint",
        columns: ["What is funded", "Who pays", "Notes"],
        rows: [
          [
            "Clinical care",
            "Government, in full",
            "Nursing, allied health, wound and medication management. No co-contribution.",
          ],
          [
            "Personal care",
            "Government, in full from 1 Oct 2026",
            "Showering, dressing, grooming, continence support.",
          ],
          [
            "Everyday living",
            "Shared",
            "Cleaning, laundry, meals, shopping, transport. Your co-contribution depends on your means assessment.",
          ],
          [
            "Home adjustments & equipment",
            "Separate funding",
            "Assessed and funded separately from your ongoing budget.",
          ],
        ],
        note:
          "TODO before launch: replace this summary with the full official classification table and current dollar figures from health.gov.au, and re-check it each time indexation changes. Do not publish figures that have not been verified against the department's current guidance.",
      },
      {
        _type: "stepProcess",
        heading: "Getting a Support at Home budget",
        steps: [
          {
            title: "Register",
            body: "Contact My Aged Care on 1800 200 422, or ask us to help you register. You will need your Medicare card.",
          },
          {
            title: "Assessment",
            body: "An assessor visits you at home and works through what you can manage and where you need help. Have a family member there if you can.",
          },
          {
            title: "Your classification",
            body: "You are assigned one of eight levels and told your quarterly budget. This is the government's decision, not a provider's.",
          },
          {
            title: "Choose us and start",
            body: "You pick your provider. We build the care plan with you, agree the schedule, and introduce your workers before they start.",
          },
        ],
      },
      {
        _type: "faqAccordion",
        heading: "Support at Home questions",
        tone: "gold-tint",
        items: [
          {
            q: "I had a Home Care Package. What happens to it?",
            a: "Transition arrangements apply to people who were receiving a package before 1 November 2025. What they mean for you depends on your level and your existing agreement — call us and we will go through your specific situation rather than guess.",
          },
          {
            q: "What happens to money I do not spend in a quarter?",
            a: "Quarterly budgets work differently to the old annual pot. Ask us how unspent funds are treated in your circumstances before you plan around them — the answer depends on your classification and the current rules.",
          },
          {
            q: "Can I use my budget for anything I like?",
            a: "No. Funds must go to services in your care plan that relate to your assessed needs. We will be straight with you about what can and cannot be included rather than let you find out later.",
          },
          {
            q: "How much will I pay?",
            a: "Clinical care costs you nothing. From 1 October 2026 personal care also costs you nothing. For everyday living services, your co-contribution depends on your means assessment through Services Australia. We will give you a written schedule before you agree to anything.",
          },
        ],
      },
      {
        _type: "ctaBand",
        heading: "Want someone to walk you through your budget?",
        body: "We will go through your classification, what it covers, and what you would actually pay — in writing, before you commit to anything.",
      },
    ],
  },

  {
    slug: "aged-care/chsp",
    title: "Commonwealth Home Support Programme (CHSP)",
    description:
      "CHSP is entry-level, government-funded help at home — usually one or two services a week. Cleaning, transport, meals, personal care and social support.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Entry-level government funded support",
        heading: "A bit of help, so you can stay where you are.",
        body:
          "Not everyone needs daily care. CHSP is for people who are managing well overall but need a hand with particular things — the vacuuming, getting to appointments, a shower a couple of times a week.",
        primary: { href: "/contact", label: "Enquire about CHSP" },
      },
      {
        _type: "featureSplit",
        id: "services",
        eyebrow: "What CHSP covers",
        heading: "Usually one or two services a week.",
        body:
          "Most people on CHSP are not receiving daily care. It is designed to be the lightest level of support that keeps someone independent at home.",
        points: [
          "Domestic assistance — cleaning, laundry, changing linen",
          "Meals — preparation, delivery, and nutrition support",
          "Transport to appointments, shopping and activities",
          "Personal care — help with showering and dressing",
          "Social support — someone to visit, or help to get to a group",
          "Basic allied health and nursing",
          "Respite, so a family carer can have a break",
        ],
      },
      {
        _type: "richText",
        id: "difference",
        heading: "How CHSP differs from Support at Home",
        tone: "jade-tint",
        paragraphs: [
          "CHSP is for lower-level needs. It is subsidised by the government and you contribute a modest amount towards each service you receive.",
          "Support at Home is for people whose needs are greater and more ongoing. It gives you an assessed classification level and a quarterly budget rather than a handful of individual services.",
          "You do not have to work out which one you need. The assessor decides, and if your needs grow, you can be reassessed for Support at Home. Plenty of people start on CHSP and move across later.",
        ],
      },
      {
        _type: "stepProcess",
        heading: "How to get CHSP",
        steps: [
          {
            title: "Register with My Aged Care",
            body: "Call 1800 200 422 or ask us to help. You will need your Medicare card.",
          },
          {
            title: "A short assessment",
            body: "For CHSP this is usually a shorter conversation than a full Support at Home assessment.",
          },
          {
            title: "Choose your provider",
            body: "You will be given a referral code. You choose who provides the service — that choice is yours.",
          },
        ],
      },
      {
        _type: "ctaBand",
        heading: "Think CHSP might be enough for now?",
        body: "Tell us what you are finding hard and we will tell you honestly whether CHSP covers it, or whether you should be assessed for something more.",
      },
    ],
  },

  {
    slug: "aged-care/private-care",
    title: "Private aged care",
    description:
      "Self-funded aged care with no assessment and no waiting list. Start this week, choose your own hours, and change the arrangement whenever you need to.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Self funded",
        heading: "Start now, without waiting for an assessment.",
        body:
          "Government-funded care requires an assessment, and assessments take time. If you need help this week — after a fall, a hospital discharge, or a carer becoming unwell — private care starts straight away.",
        primary: { href: "/contact", label: "Arrange private care" },
      },
      {
        _type: "featureSplit",
        id: "why",
        eyebrow: "When people choose private care",
        heading: "Usually urgency, or wanting more than funding covers.",
        body:
          "Private care is not a lesser option. It is often the sensible one, and many families use it alongside a government package rather than instead of it.",
        tone: "gold-tint",
        points: [
          "You need help now and an assessment has not come through yet",
          "Someone is coming home from hospital this week",
          "The family carer needs a break, or has become unwell themselves",
          "You want more hours than your funded budget covers",
          "You would rather not be assessed at all",
          "You want a specific arrangement — same worker, set times, particular tasks",
        ],
      },
      {
        _type: "richText",
        id: "how",
        heading: "How it works",
        paragraphs: [
          "You tell us what you need and when. We quote you an hourly rate in writing before anything starts — no joining fee, no exit fee, and no minimum contract term.",
          "You can increase, reduce or stop the service whenever you like. If a government package comes through later, we will help you transition onto it and reduce what you are paying privately.",
          "The workers, the training and the clinical oversight are exactly the same as for our government-funded clients. The only difference is who pays.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Need help this week?",
        body: "Call us and we will tell you honestly how quickly we can start in your area, and what it will cost.",
      },
    ],
  },

  {
    slug: "aged-care/culturally-responsive-care",
    title: "Culturally responsive care",
    description:
      "Halal meals, prayer accommodated in the schedule, gender-matched personal care and workers who speak your language. Care that respects who you are.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "What we are known for",
        heading: "You should not have to explain yourself in your own home.",
        body:
          "Hidayah means guidance. It also describes how we were founded — by people who watched their own parents receive care that did not understand them. Culture is not a question we ask at intake and then file. It is written into the care plan.",
        primary: { href: "/contact", label: "Talk to us about your family" },
      },
      {
        _type: "richText",
        id: "why",
        heading: "Why this matters more than it sounds",
        paragraphs: [
          "When an older person is tired, unwell or living with dementia, the effort of explaining their own household to a stranger is not a small thing. Being handed food they cannot eat, or being helped to shower by someone of the opposite gender, is not a minor inconvenience — for many people it is genuinely distressing.",
          "The strengthened Aged Care Quality Standards, which have applied since November 2025, name diversity explicitly as something providers must address. We would be doing this regardless, but it is worth knowing it is a requirement rather than a nicety.",
          "This page describes what we do concretely, because vague reassurance about being culturally sensitive is exactly what has failed families before.",
        ],
      },
      {
        _type: "featureSplit",
        id: "practice",
        eyebrow: "In practice",
        heading: "What this actually looks like day to day.",
        body:
          "These are commitments, not aspirations. If we cannot meet one of them in your area, we will tell you before you sign anything.",
        tone: "gold-tint",
        points: [
          "Halal meal preparation, and respect for how your kitchen is organised — separate utensils, no cross-contamination",
          "Prayer times and qibla direction built into the visit schedule, not worked around",
          "Gender-matched personal care arranged as the default, so nobody has to ask",
          "Support workers who speak your language, matched at the point of allocation",
          "Care plans that account for Ramadan — including changed meal and medication timing — and for Eid",
          "Modesty respected in how personal care is delivered and how the home is entered",
          "Family involved in decisions where that is how your household works",
          "Culturally and religiously aware palliative and end-of-life care, coordinated with your community",
        ],
      },
      {
        _type: "richText",
        id: "everyone",
        heading: "This is for every family, not only Muslim families",
        tone: "jade-tint",
        paragraphs: [
          "We are named for a concept from Islamic tradition and we understand Muslim households well. That is where our expertise started, and we do not hide it.",
          "But the underlying skill — noticing what matters in someone's home and building care around it rather than over it — applies to every family. A Greek grandmother, a Vietnamese father, an Aboriginal Elder, a same-sex couple who have had bad experiences with providers before: the work is the same work.",
          "We welcome people of every faith, culture, language, ability, gender and sexuality. If your household has particular requirements, tell us at the first conversation and we will tell you honestly whether we can meet them.",
        ],
      },
      {
        _type: "faqAccordion",
        heading: "Questions families ask",
        items: [
          {
            q: "Can you guarantee a worker of a particular gender?",
            a: "For personal care we arrange gender matching as the default. Availability varies by location, so we will tell you honestly at the first conversation whether we can guarantee it where you live rather than promise and then fail.",
          },
          {
            q: "Which languages do your workers speak?",
            a: "Our team collectively speaks a number of languages including Arabic, Turkish, Urdu, Somali and Bengali. Which are available depends on your area — ask us about your suburb specifically.",
          },
          {
            q: "Do you understand Ramadan care needs?",
            a: "Yes. Fasting changes meal timing, medication timing, hydration and energy levels, and it affects how personal care should be scheduled. We adjust care plans for Ramadan rather than expecting families to manage around a fixed roster.",
          },
          {
            q: "What if I am not Muslim?",
            a: "You are equally welcome. The great majority of what we do — listening properly, matching workers thoughtfully, respecting how a household runs — is not faith-specific at all.",
          },
        ],
      },
      {
        _type: "ctaBand",
        heading: "Tell us what matters in your household.",
        body: "A free conversation, in your language where we can. We will be honest about what we can and cannot arrange in your area.",
      },
    ],
  },
];
