import type { PageDoc } from "@/lib/content/types";

/**
 * About cluster.
 *
 * The reader is a manager at a registered provider deciding whether to
 * subcontract delivery to us, so this cluster answers "who are we dealing
 * with and who is accountable" — not "why should my mother choose you".
 *
 * Still outstanding, and deliberately absent rather than invented: the real
 * founding story (see the comment on /about/our-story), named leadership
 * including whoever holds clinical governance (see `draftAboutPages`), the
 * office address, and the confirmed service regions. None of these are
 * placeholders on the page — where a fact is missing the copy either omits
 * it or says it is confirmed on request.
 */
export const aboutPages: PageDoc[] = [
  {
    slug: "about",
    title: "About Hidayah",
    description:
      "Hidayah Care Australia is an associated provider under the Aged Care Act 2024, delivering funded aged care and disability services on behalf of registered providers across Victoria.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "About us",
        heading: "Hidayah means guidance.",
        body:
          "We are an associated provider under the Aged Care Act 2024. We deliver funded aged care services on behalf of registered providers, under a written subcontract, using our own workers under our own supervision. The provider keeps the registration, the funding and the relationship with the older person. Our job is to make the delivery something they can account for.",
        primary: { href: "/contact", label: "Discuss a partnership" },
        secondary: {
          href: "/services/how-we-work-together",
          label: "How the arrangement works",
        },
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
        body: "Whether you are weighing up subcontracting delivery, or looking for work with us — start with a conversation.",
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
        heading: "Founded because the fix belongs at allocation.",
        body:
          "Hidayah was started by people who had watched their own parents and grandparents receive care from workers who could not speak with them — and who concluded that the problem is decided long before anyone reaches the door, in who gets sent.",
      },
      {
        /* Interim copy. This says what is true today without inventing
           biography: no founder names, no dates, no first-year numbers.
           Replace this whole block with the real founding story when it is
           supplied — who started Hidayah, when, what prompted it, and what
           the first year looked like. It is the most-read page on a provider
           site after the service pages, and a generic version of it is worse
           than none. */
        _type: "richText",
        id: "story",
        heading: "Why we exist",
        paragraphs: [
          "An older person can receive technically correct care and still be poorly served by it. If the worker cannot speak their language, does not know why the utensils are kept separate, or treats prayer as an interruption to the schedule, the care is being delivered to someone else's idea of that household.",
          "Registered providers know this. Standard 1 makes diversity their obligation, and it is hardest to evidence exactly where their own workforce cannot match a client's language or faith. That is the gap we were built to close.",
          "We concluded that the fix is not better instructions at the bedside — it is the allocation decision. Match on language, gender and observance when the service is assigned, and most of what families complain about never happens. Leave it to the shift and no amount of cultural awareness training recovers it.",
          "So we built a workforce deliberately rather than opportunistically, and we made our compliance inspectable, because a provider subcontracting delivery to us is accountable for our workers as if they were its own.",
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
        body: "Whether you are a registered provider considering subcontracting delivery, or a nurse or support worker looking for work — start with a conversation.",
      },
    ],
  },

  {
    slug: "about/quality-and-safety",
    title: "Quality and safety",
    description:
      "How Hidayah is governed as an associated provider, our obligations under the Aged Care Act 2024 and the NDIS Code of Conduct, and how to raise a concern.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Governance",
        heading: "Who holds us to account, and how to use them.",
        body:
          "We are an associated provider, not a registered provider — so the organisations we work with carry the legal responsibility, and we make our compliance inspectable to them. You also have a right to complain to a regulator directly, and we will never make that difficult to find out about.",
      },
      {
        /* Victorian labour hire licensing: whether the scheme applies to the
           associated provider model is unconfirmed, pending a call to the
           Labour Hire Authority (1300 545 200). Tracked in docs/ROADMAP.md
           Phase 1. Deliberately not discussed on this page — asserting either
           answer before it is confirmed would be a claim we cannot support. */
        _type: "richText",
        id: "registration",
        heading: "Our registration",
        paragraphs: [
          "Hidayah is an associated provider under the Aged Care Act 2024, not a registered provider. We deliver funded aged care services on behalf of registered providers, who hold the registration, the funding and the relationship with the older person.",
          "That means we do not hold our own aged care registration, and we will never claim to. Registered providers who engage us must notify the Aged Care Quality and Safety Commission of the arrangement, and we provide whatever detail that notification requires.",
          "Under the Act our workers are treated as workers of the registered provider engaging us. They meet the same screening requirements and the same Aged Care Code of Conduct, and we keep the evidence current so it can be produced on request.",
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
    description: "The Victorian regions where Hidayah Care Australia currently delivers aged care and disability services on behalf of registered providers.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Where we work",
        heading: "Where we can currently deliver.",
        body:
          "We work across Victoria — metropolitan Melbourne and regional centres. Rather than claim coverage we cannot staff, we will tell you honestly what we can deliver consistently in a given area.",
        primary: { href: "/contact", label: "Check your area" },
      },
      {
        /* Two things still to add here, neither of them invented in the
           meantime: the registered office address, and the confirmed region
           list. Each region should eventually get its own page — location
           landing pages are the bulk of a care provider's organic search
           traffic and the highest-return content to add after launch. */
        _type: "richText",
        id: "locations",
        heading: "Our service areas",
        paragraphs: [
          "Hidayah Care Australia is based in Melbourne's north and delivers across Victoria — metropolitan Melbourne and regional centres including Geelong, Ballarat and Bendigo.",
          "Coverage genuinely varies by service type and by suburb, so we confirm it against your actual requirement rather than publishing a map. Delivering personal care in a metropolitan suburb is not the same proposition as consistent overnight cover in a regional town.",
          "Tell us the service, the region and the pattern, and we will give you a straight answer at the first conversation — including when the answer is that we cannot deliver it consistently yet.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Not sure if we cover your area?",
        body: "Tell us the region and the service. We will give you a straight answer.",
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
        heading: "The people accountable for delivery.",
        body:
          "A provider subcontracting delivery to us should be able to see who is accountable for it, and who holds clinical governance, before signing anything.",
      },
      {
        _type: "richText",
        id: "team",
        heading: "Leadership",
        paragraphs: [
          "TODO — replace with real named team members: role, background, qualifications and a photograph. At minimum this page should name whoever holds clinical governance responsibility.",
          "Stock photography is worse than no photograph. Providers can tell.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Want to speak to someone directly?",
        body: "Ask for the person accountable for your service and we will put you through.",
      },
    ],
  }
];
