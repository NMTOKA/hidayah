import type { PageDoc } from "@/lib/content/types";

/**
 * TODO before launch: every page in this cluster needs real content —
 * founding story, named leadership with photographs, the actual
 * registration categories held, and the real office locations.
 * Placeholders are marked inline.
 */
export const aboutPages: PageDoc[] = [
  {
    slug: "about",
    title: "About Hidayah",
    description:
      "Who we are, how we are governed, and where we work. Hidayah Care Australia provides aged care, disability support and aged care service delivery.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "About us",
        heading: "Hidayah means guidance.",
        body:
          "We supply nurses and care staff to aged care, home care and disability providers across Victoria. We are a associated provider, not a care provider — the organisations we work with hold the client relationship, and our job is to make sure the person who turns up is the right one.",
        primary: { href: "/contact", label: "Get in touch" },
      },
      {
        _type: "serviceGrid",
        id: "about-nav",
        heading: "More about us",
        cards: [
          { title: "Our story", href: "/about/our-story", description: "Why Hidayah exists and what we set out to do differently." },
          { title: "Quality & governance", href: "/about/quality-and-safety", description: "How we are governed and held to account." },
          { title: "Where we work", href: "/about/locations", description: "The Victorian regions we currently deliver in." },
        ],
      },
      {
        _type: "ctaBand",
        heading: "Want to talk to someone?",
        body: "Whether you are looking for care, a job, or staff for your service — start with a conversation.",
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
        heading: "Founded because the system was not built for every family.",
        body:
          "Hidayah was started by people who had watched their own parents and grandparents receive care from workers who did not understand them — and who concluded that the fix belongs upstream, in who gets sent to the shift.",
      },
      {
        _type: "richText",
        id: "story",
        heading: "Why we exist",
        paragraphs: [
          "TODO — replace with the real founding story: who started Hidayah, when, what happened that prompted it, and what the first year looked like. This is the most-read page on most provider sites after the service pages, and a generic version of it is worse than none.",
          "It should be specific and personal. Families choosing a care provider are looking for evidence that real people are behind it.",
        ],
      },
      {
        _type: "featureSplit",
        id: "values",
        eyebrow: "What we hold ourselves to",
        heading: "Four things we do not compromise on.",
        body: "These are the standards we would want applied to our own families.",
        tone: "jade-tint",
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
        body: "For care, for staffing, or for a job — start with a conversation.",
      },
    ],
  },

  {
    slug: "about/quality-and-safety",
    title: "Quality and safety",
    description:
      "How Hidayah is registered and governed, our obligations under the Aged Care Act 2024 and the NDIS Code of Conduct, and how to raise a concern.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Governance",
        heading: "Who holds us to account, and how to use them.",
        body:
          "We are an associated provider, not a registered provider — so the organisations we work with carry the legal responsibility, and we make our compliance inspectable to them. You also have a right to complain to a regulator directly, and we will never make that difficult to find out about.",
      },
      {
        _type: "richText",
        id: "registration",
        heading: "Our registration",
        paragraphs: [
          "Hidayah is an associated provider under the Aged Care Act 2024, not a registered provider. We deliver funded aged care services on behalf of registered providers, who hold the registration, the funding and the relationship with the older person.",
          "That means we do not hold our own aged care registration, and we will never claim to. Registered providers who engage us must notify the Aged Care Quality and Safety Commission of the arrangement, and we provide whatever detail that notification requires.",
          "TODO before launch: confirm with the Labour Hire Authority (1300 545 200) whether Victorian labour hire licensing applies to this model, and record the outcome here. Set site.labourHireApplies accordingly.",
        ],
      },
      {
        _type: "featureSplit",
        id: "standards",
        eyebrow: "The standards we work to",
        heading: "What applies to us.",
        body:
          "The Aged Care Act 2024 and the seven strengthened Quality Standards have applied since 1 November 2025.",
        points: [
          "The strengthened Aged Care Quality Standards, including governance, clinical care, food and nutrition, dementia and diversity",
          "The Aged Care Code of Conduct",
          "The NDIS Practice Standards and the NDIS Code of Conduct",
          "The Aged Care Rules 2025, including service agreement requirements",
          "Privacy Act 1988 and the Australian Privacy Principles",
        ],
      },
      {
        _type: "richText",
        id: "raise",
        heading: "Raising a concern",
        tone: "gold-tint",
        paragraphs: [
          "Tell us first if you are comfortable doing so — we would rather hear it and fix it. But you are not required to.",
          "For aged care, contact the Aged Care Quality and Safety Commission on 1800 951 822. For NDIS services, contact the NDIS Quality and Safeguards Commission on 1800 035 544.",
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
    description: "Where Hidayah Care Australia currently delivers aged care, disability support and staffing services.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Where we work",
        heading: "Where we can currently deliver.",
        body:
          "We work across Victoria — metropolitan Melbourne and regional centres. Rather than claim national coverage we cannot staff, we will tell you honestly what we can deliver in your suburb.",
        primary: { href: "/contact", label: "Check your area" },
      },
      {
        _type: "richText",
        id: "locations",
        heading: "Our service areas",
        paragraphs: [
          "Hidayah Care Australia is based in Melbourne's north and delivers services across Victoria — metropolitan Melbourne, Geelong, Ballarat, Bendigo and surrounding regional areas.",
          "Coverage genuinely varies by service and by suburb. Home care in a metropolitan area is not the same proposition as consistent SIL staffing in a regional town, and we would rather tell you that at the first conversation than take a referral we cannot staff.",
          "TODO — replace with the real office address and confirmed service regions. Each region should eventually get its own page: location landing pages are the bulk of a care provider's organic search traffic and are the highest-return content to add after launch.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Not sure if we cover your area?",
        body: "Tell us your suburb and the service you need. We will give you a straight answer.",
      },
    ],
  },
];

/**
 * Team page — NOT PUBLISHED.
 *
 * Held out of `aboutPages` deliberately. A page that says "our team" and
 * then names nobody reads worse to a prospective partner than no page at
 * all, and a clinical governance lead is not something to invent.
 *
 * To restore: add real bios below, spread `draftAboutPages` into
 * `aboutPages`, re-add the nav entry in `lib/site.ts`, put the card back
 * in the about overview, and drop the /about/team redirect from
 * `next.config.ts`.
 *
 * Needed per person: full name, role, background, qualifications, and
 * who holds clinical governance responsibility.
 */
export const draftAboutPages: PageDoc[] = [
{
    slug: "about/team",
    title: "Our team",
    description: "The people responsible for care delivery, clinical oversight and governance at Hidayah Care Australia.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Our team",
        heading: "The people accountable for your care.",
        body:
          "Families should be able to see who is responsible before they hand over the care of someone they love.",
      },
      {
        _type: "richText",
        id: "team",
        heading: "Leadership",
        paragraphs: [
          "TODO — replace with real named team members: role, background, qualifications and a photograph. At minimum this page should name whoever holds clinical governance responsibility.",
          "Stock photography is worse than no photograph. Families can tell.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Want to speak to someone directly?",
        body: "Ask for the person responsible for your service and we will put you through.",
      },
    ],
  }
];
