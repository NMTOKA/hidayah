export type Post = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readingMinutes: number;
  category: "Aged care" | "NDIS" | "Careers" | "Culture";
  paragraphs: string[];
};

/**
 * Insights.
 *
 * Written for a manager at a registered provider weighing up subcontracted
 * delivery — not for families choosing care. The one exception is the
 * careers piece, which addresses nurses and support workers considering
 * working for us.
 *
 * Every regulatory fact here is checkable, and a provider will check.
 * Verified September 2026:
 *  - Support at Home replaced Home Care Packages and STRC on 1 Nov 2025
 *  - Eight classification levels; budgets released quarterly
 *  - Clinical care fully government funded
 *  - Price caps were due 1 July 2026 but were deferred in May 2026 with no
 *    new date (Aged Care Insite, May 2026). Re-check before relying on it.
 *  - Personal care fully funded, no co-contribution, from 1 Oct 2026
 *  - Aged Care Act 2024 and the seven strengthened Quality Standards from
 *    1 Nov 2025
 * Do not add a claim to this file that cannot be sourced.
 */
export const posts: Post[] = [
  {
    slug: "support-at-home-delivery-capacity",
    title: "Support at Home has made delivery capacity the constraint",
    description:
      "Eight levels, quarterly budgets and scrutiny of prices changed what providers can charge. What they can reliably deliver at that price is now the harder problem.",
    publishedAt: "2026-09-02",
    readingMinutes: 6,
    category: "Aged care",
    paragraphs: [
      "For most of the last decade, the difficult question in home care was commercial: what can we charge, and how do we structure fees so the package covers the service. Since November 2025 that question has largely been answered for you, and a harder one has taken its place.",
      "Support at Home replaced Home Care Packages and the Short-Term Restorative Care Programme on 1 November 2025, alongside the Aged Care Act 2024. Four package levels became eight classification levels, so funding now tracks assessed need much more closely — which means your delivery mix has to track it more closely too. A client whose classification reflects a specific pattern of need is a client whose service schedule has to actually match that pattern.",
      "Budgets are released quarterly rather than annually. This was deliberate, and it removed a shock absorber you may not have noticed you were relying on. Under the old system a delivery shortfall in one month could be quietly recovered later in the year. A quarter is not long enough to do that, so an unmet quarter tends to stay unmet.",
      "Clinical care is fully government funded. From 1 October 2026 personal care is too, with no co-contribution at all. Price caps on Support at Home services were due to start on 1 July 2026, but in May 2026 the government deferred them, with no new date. Providers set their own prices for now, and the pricing authority publishes advice on efficient prices — but caps may still be introduced, and prices are being watched closely.",
      "Put those together and the commercial lever has moved. You are no longer competing mainly on what you charge; you are competing on whether you can deliver reliably at a price you can defend, in the regions where your clients actually live, at the times they actually need someone.",
      "That is a workforce question, and it is why more providers are looking at subcontracted delivery than were two years ago. A region with three clients does not justify a permanent roster. A service type you deliver twice a week does not justify building a team around it. Overnight cover in a regional town is where good rosters go to fail.",
      "The trap is engaging a delivery partner whose rate card was written for the old funding model. If a subcontractor quotes you a rate that assumes you can pass costs through to the client, they have not read the reforms, and the quote will not survive scrutiny of your prices — or price caps when they arrive.",
      "The other trap is worse and quieter: a partner who accepts scope they cannot consistently deliver. An unfilled service is a problem you can see and manage. A service that is filled unreliably, by a different worker each time, is a continuity failure that shows up in your quality data and your complaints, months after you signed.",
      "Ask a prospective delivery partner what they will not take on. A partner who says no to something is telling you their capacity assessment is real. One who accepts everything is telling you the opposite.",
    ],
  },
  {
    slug: "overseeing-an-associated-provider",
    title: "What overseeing an associated provider actually involves",
    description:
      "Under the Aged Care Act 2024, a subcontractor's workers count as yours and you cannot contract out your responsibility. Here is what the Commission expects you to be able to show.",
    publishedAt: "2026-08-26",
    readingMinutes: 6,
    category: "Aged care",
    paragraphs: [
      "If you subcontract the delivery of funded aged care services to another organisation, that organisation is an associated provider — and the arrangement is not invisible to the regulator. It is something you notify, something you oversee, and something you have to be able to evidence.",
      "Start with the trigger. The associated provider definition bites where the subcontracted services appear on the Aged Care Service List. If you are unsure whether a particular service is captured, that is worth settling before the contract rather than after, because everything below follows from it.",
      "You notify the Aged Care Quality and Safety Commission of your associated providers at registration, again at renewal, and whenever the arrangements change. That last one catches people out. A new service type, a new region, a materially different scope — these are changes, not administrative details, and the obligation to tell the Commission sits with you rather than with your subcontractor.",
      "The provision that matters most is this: under the Act, an associated provider's workers are treated as your workers. They must meet the same screening requirements. The Aged Care Code of Conduct applies to them. When something goes wrong on one of their shifts, it happened on your service.",
      "And you cannot contract out your legal responsibility. An indemnity clause allocates commercial risk between two companies; it does not move your regulatory accountability anywhere. You remain the registered provider, and the Commission will hold you to that.",
      "What the Commission expects in return is that you maintain effective mechanisms to oversee the arrangement. In practice that means being able to answer specific questions about specific people: who delivered this service, what screening do they hold, when does it expire, what training have they completed, and what happened when that incident was reported.",
      "So the practical test of a delivery partner is not whether they say they are compliant. It is how quickly they can put a named worker's evidence in front of you, in a form you could hand to an assessor without reformatting it. Ask for that during due diligence, not after an incident. A partner who needs a week to produce screening evidence for one worker will need a month during an audit.",
      "Ask how incidents reach you, and how fast. Same-day notification with a written report inside 24 hours is achievable and is roughly what your own internal standard probably is. If a subcontractor's answer is vaguer than your own process, you have found a gap you will be accountable for.",
      "Ask what happens when they cannot deliver. The honest answer involves telling you early. The dangerous answer involves quietly substituting someone unsuitable to protect the relationship.",
      "None of this is exotic. It is the same oversight you already apply to your own workforce, extended to people you do not employ — which is exactly why it has to be written into the agreement rather than assumed from goodwill.",
    ],
  },
  {
    slug: "vetting-a-delivery-partner-on-diversity",
    title: "Vetting a delivery partner on Standard 1",
    description:
      "Almost every subcontractor says they deliver culturally sensitive care. Here are the questions that separate the ones who have done the work.",
    publishedAt: "2026-08-18",
    readingMinutes: 5,
    category: "Culture",
    paragraphs: [
      "Standard 1 makes diversity your obligation, and it is hardest to evidence exactly where your own workforce cannot match a client's language or faith. That is the gap subcontracting is often meant to close — and it is the gap where a subcontractor is most likely to let you down, because a statement of values costs nothing to write.",
      "The useful questions are concrete, because the distance between the statement and the practice is where the failure lives. These are worth asking before you sign, and worth asking about a specific client rather than in general.",
      "Ask which languages are available in the client's suburb, at the times the service runs. Not organisation-wide. A partner can truthfully claim twenty languages and still have nobody available in that postcode on a Tuesday night. A specific answer is a real answer; a total is a marketing number.",
      "Ask whether gender-matched personal care is arranged by default or on request. There is a substantial difference. If the older person has to ask each time — or worse, has to explain why — it will not happen consistently, and the inconsistency will surface as a complaint against you.",
      "Ask who prepares food and how. If a client eats halal, can the worker prepare it, and do they understand why separate utensils matter? Someone who has thought about this answers immediately and concretely. Someone who has not talks about respecting dietary requirements.",
      "Ask what changes during Ramadan. Fasting shifts meal timing, medication timing, hydration and energy levels, which means it shifts the care plan. A partner who has done this before will describe the adjustment. A partner who has not will offer to accommodate.",
      "Ask about end of life. This is the hardest question and the most important one. Practices around dying, washing the body, and who is present differ enormously between communities, and getting it wrong is not something a family forgives or forgets — and it is your name on the service.",
      "Then ask the question that tests all of the above: at what point in the process does matching happen? If cultural matching occurs at allocation, it is a system. If it occurs when someone complains, it is a repair. Only one of those is evidence you can show an assessor.",
      "None of this is difficult or exotic. It is just specific. A delivery partner who cannot be specific has not done the work, and Standard 1 will remain your problem no matter what the subcontract says.",
    ],
  },
  {
    slug: "what-to-look-for-in-a-care-employer",
    title: "Nursing and support work: what to look for in an employer",
    description:
      "Pay rates are the easy comparison. These are the things that actually determine whether the job is liveable.",
    publishedAt: "2026-08-10",
    readingMinutes: 4,
    category: "Careers",
    paragraphs: [
      "Most employers in aged care and disability advertise a headline hourly rate. Fewer will tell you how often shifts get cancelled, whether travel is paid, or who answers the phone at 6am when something goes wrong on a shift.",
      "Ask when you get paid and how reliably. Weekly is better than fortnightly, and an employer who is vague about this is telling you something.",
      "Ask what happens when a shift is cancelled at short notice. Some organisations pay a cancellation rate; many do not. If you have arranged childcare around a shift, this is not a small question.",
      "Ask whether mandatory training is paid. You are required to complete it, so being expected to do it in your own time is effectively a pay cut.",
      "Ask whether travel between clients is paid, if you are doing community work. Unpaid travel can quietly consume an hour a day.",
      "Ask what happens if you decline a shift. Somewhere decent, nothing. Elsewhere you will quietly stop being offered work, which nobody will ever admit to.",
      "Ask who supervises you and who you escalate to. In aged care this is not a nicety — you need to know who you call when a client's condition changes and the decision is above your scope.",
      "And ask who actually knows you. Somewhere you deal with a different coordinator every week does not know your skills, your languages or the settings you work well in — which means it cannot match you properly, and matching is most of what determines whether a shift goes smoothly.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
export function getAllPosts() {
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
