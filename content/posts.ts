export type Post = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readingMinutes: number;
  category: "NDIS" | "Careers" | "Culture";
  paragraphs: string[];
};

/**
 * Insights.
 *
 * Written for a manager at a registered NDIS provider weighing up
 * subcontracted delivery — not for families choosing support. The one
 * exception is the careers piece, which addresses support workers
 * considering working for us.
 *
 * Every regulatory fact here is checkable, and a provider will check.
 * Verified to Dec 2026:
 *  - Supports are capped by the NDIS Pricing Arrangements and Price Limits,
 *    republished by the NDIA each year. Re-check the current edition before
 *    relying on any figure.
 *  - The NDIS Code of Conduct applies to registered and unregistered
 *    providers alike, and to every worker.
 *  - Since 1 July 2026 supported independent living requires registration
 *    regardless of how a participant's plan is managed.
 *  - Travel between participants is paid working time under the SCHADS
 *    Award (MA000100) and does not break a shift.
 * Do not add a claim to this file that cannot be sourced.
 *
 * Dec 2026: the two provider pieces were rewritten from aged care to NDIS
 * when Hidayah repositioned. Their old slugs redirect — see next.config.ts.
 */
export const posts: Post[] = [
  {
    slug: "ndis-delivery-capacity",
    title: "Price limits are fixed. Delivery capacity is not.",
    description:
      "The NDIA publishes what you may charge, so price is not where providers compete. Whether you can staff a support reliably, in the suburb it is needed, is the harder problem.",
    publishedAt: "2026-09-02",
    readingMinutes: 6,
    category: "NDIS",
    paragraphs: [
      "In most markets the difficult question is commercial: what can we charge, and how do we structure it so the work pays. Under the NDIS that question is largely answered for you before you ask it. The NDIA publishes the NDIS Pricing Arrangements and Price Limits, and a support has a ceiling. You can charge less. You cannot charge more.",
      "That single fact moves the whole contest. If every provider in your region is working to the same ceiling, price is not a differentiator — it is a constraint you all share. What separates providers is whether they can actually deliver the support, in the suburb where the participant lives, at the time the participant needs someone, with the same worker often enough that it is recognisable as a relationship.",
      "That is a workforce question, and it is why more providers are weighing subcontracted delivery than were two years ago. A region with three participants does not justify a permanent roster. A support you deliver twice a week does not justify building a team around it. A participant whose language, gender preference or observance your own workforce cannot match is a matching problem no amount of goodwill in a shift solves.",
      "The economics of a subcontractor are worth understanding before you read a rate card, because they explain which quotes are real. Under the SCHADS Award, travel between participants is paid working time. A worker is therefore paid for hours you are not billed for, and the gap between paid hours and billable hours is where an under-priced subcontractor quietly fails. A partner running a spread-out, low-density run cannot hold a low rate and also turn up every week — one of those two things gives way, and it will not be the rate.",
      "So the first trap is a rate card that ignores the price limit. If a subcontractor quotes you something that leaves you no margin inside the cap, they have not read the arrangements, and the quote will not survive the first invoice.",
      "The second trap is worse and quieter: a partner who accepts scope they cannot consistently deliver. An unfilled support is a problem you can see and manage. A support that is filled unreliably, by a different worker each time, is a continuity failure that surfaces in your participant feedback and your incident data months after you signed — by which point it is your name on it.",
      "There is a third, specific to the NDIS. Since 1 July 2026 supported independent living requires registration regardless of how a participant's plan is managed. If an unregistered subcontractor offers you SIL, they are either mistaken about the rules or willing to work around them, and neither is something you want attached to your registration.",
      "The useful question in due diligence is not whether a prospective partner is compliant — everyone says yes to that. Ask what they will not take on. A partner who says no to something is telling you their capacity assessment is real. One who accepts everything is telling you the opposite, and you will find out which when a worker does not arrive.",
    ],
  },
  {
    slug: "overseeing-a-subcontracted-provider",
    title: "What overseeing a subcontracted provider actually involves",
    description:
      "Subcontracting delivery does not move your accountability. The supports are still yours, the Code of Conduct still applies, and the Commission will still ask you what you did about it.",
    publishedAt: "2026-08-26",
    readingMinutes: 6,
    category: "NDIS",
    paragraphs: [
      "If you subcontract the delivery of NDIS supports to another organisation, the arrangement is not invisible to the regulator. You remain the registered provider. The supports are delivered against your registration, to participants who have an agreement with you, and when something goes wrong it happened on your service.",
      "That is the provision worth internalising before the commercial terms. An indemnity clause allocates risk between two companies; it does not move regulatory accountability anywhere. The NDIS Practice Standards apply to the supports you deliver, and subcontracting is a way of delivering them, not an exception to them.",
      "The NDIS Code of Conduct reaches further than registration does. It applies to registered and unregistered providers alike, and to every worker delivering a support — so a subcontractor cannot be outside it, and neither can a worker they engaged last week. Worker screening obligations attach to risk-assessed roles, and a subcontractor's workers in those roles are screened or they do not work.",
      "What oversight means in practice is being able to answer specific questions about specific people. Who delivered this support. What screening do they hold, and when does it expire. What training have they completed. What happened when that incident was reported, and who did it reach.",
      "So the practical test of a delivery partner is not whether they claim to be compliant. It is how quickly they can put a named worker's evidence in front of you, in a form you could hand to an auditor without reformatting it. Ask for that during due diligence, not after an incident. A partner who needs a week to produce screening evidence for one worker will need a month during an audit — and an audit is precisely when you will be asking.",
      "Ask how incidents reach you, and how fast. Same-day notification with a written report inside 24 hours is achievable, and is roughly what your own internal standard probably already is. If a subcontractor's answer is vaguer than your own process, you have found a gap you will be accountable for.",
      "Ask what happens when they cannot deliver. The honest answer involves telling you early, while you still have options. The dangerous answer involves quietly substituting someone unsuitable to protect the relationship — which is how a staffing problem becomes a reportable incident.",
      "Ask to see their registers. A provider who maintains a worker check register with expiry dates, an incident register that records what was done rather than only what happened, and a continuous improvement register where complaints end in changes, is a provider whose compliance survives contact with a bad week. One who offers you a policy document instead is showing you the thing that is easiest to produce.",
      "None of this is exotic. It is the oversight you already apply to your own workforce, extended to people you do not employ — which is exactly why it belongs in the written agreement rather than in goodwill.",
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
      "Ask whether gender-matched personal care is arranged by default or on request. There is a substantial difference. If the participant has to ask each time — or worse, has to explain why — it will not happen consistently, and the inconsistency will surface as a complaint against you.",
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
      "Most employers in disability support advertise a headline hourly rate. Fewer will tell you how often shifts get cancelled, whether travel is paid, or who answers the phone at 6am when something goes wrong on a shift.",
      "Ask when you get paid and how reliably. Weekly is better than fortnightly, and an employer who is vague about this is telling you something.",
      "Ask what happens when a shift is cancelled at short notice. Some organisations pay a cancellation rate; many do not. If you have arranged childcare around a shift, this is not a small question.",
      "Ask whether mandatory training is paid. You are required to complete it, so being expected to do it in your own time is effectively a pay cut.",
      "Ask whether travel between clients is paid, if you are doing community work. Unpaid travel can quietly consume an hour a day.",
      "Ask what happens if you decline a shift. Somewhere decent, nothing. Elsewhere you will quietly stop being offered work, which nobody will ever admit to.",
      "Ask who supervises you and who you escalate to. In disability support this is not a nicety — you need to know who you call when a participant's situation changes and the decision is above your scope.",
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
