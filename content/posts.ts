export type Post = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readingMinutes: number;
  category: "Aged care" | "NDIS" | "Careers" | "Culture";
  paragraphs: string[];
};

/** TODO: replace with real editorial. These are accurate, useful drafts
 *  covering the questions families most often arrive searching for. */
export const posts: Post[] = [
  {
    slug: "support-at-home-what-changed",
    title: "Support at Home: what actually changed",
    description:
      "Home Care Packages ended in November 2025. Here is what replaced them, in plain language — eight levels, quarterly budgets, and clinical care fully funded.",
    publishedAt: "2026-09-02",
    readingMinutes: 6,
    category: "Aged care",
    paragraphs: [
      "If you have been told your Home Care Package no longer exists, that is correct — and it is not something you did wrong. Home Care Packages and the Short-Term Restorative Care Programme were both replaced by Support at Home on 1 November 2025, alongside a new Aged Care Act.",
      "The most useful thing to understand is that funding is now much more closely matched to what you actually need. The old system had four package levels. Support at Home has eight classification levels, so there is far less of the old problem where someone sat on a level that did not quite fit.",
      "Money now arrives quarterly rather than as one annual amount. This was deliberate. Under the old system, annual funds could sit unspent, or be eroded by management fees, before they reached anyone's actual care.",
      "The change that matters most to household budgets is that clinical care — nursing, allied health, wound care, medication management — is fully funded by the government. It does not come out of your budget and you do not contribute towards it.",
      "Two further changes have landed during 2026. From 1 July, government price caps apply to every Support at Home service, so what a provider may charge for a given service is limited. And from 1 October 2026, personal care is also fully government funded with no co-contribution at all.",
      "If you were receiving a package before November 2025, transition arrangements apply to you. What they mean in your specific case depends on your level and your existing agreement, so it is worth asking your provider directly rather than relying on a general explanation like this one.",
    ],
  },
  {
    slug: "my-aged-care-assessment-what-to-expect",
    title: "What actually happens at an aged care assessment",
    description:
      "The assessment is a conversation, not a test. Here is who comes, what they ask, and the single most common mistake people make.",
    publishedAt: "2026-08-26",
    readingMinutes: 5,
    category: "Aged care",
    paragraphs: [
      "The most common mistake people make at an aged care assessment is having a good day.",
      "That sounds flippant, but it is the single thing we see cost people the support they need. An assessor visits, you want to seem capable, so you describe your best day rather than your average one. The assessment is then based on that.",
      "Describe your worst week, not your best day. If you can shower yourself on a good morning but not after a bad night, say both. If your daughter drives two hours every Sunday to do your shopping, say that — the assessor needs to know what support is already propping things up, because that support counts.",
      "Practically: an assessor comes to your home. They will ask about how you manage day to day — washing, dressing, cooking, cleaning, getting out, taking medication, and how you have been feeling. It usually takes around an hour.",
      "Have someone with you if you can. A family member will often remember things you have normalised, and having a second person there is not seen as a problem.",
      "Write things down beforehand. What is hard, what you have stopped doing, what has changed in the last year, and any falls or hospital visits. People consistently forget these in the moment.",
      "You can ask for an interpreter, and you should if you would rather not do the whole thing in English. It is free and you are entitled to it.",
      "The assessor decides your classification level, not your provider. Once you have it, you choose who delivers your care — and you can change that choice later without justifying it to anyone.",
    ],
  },
  {
    slug: "culturally-appropriate-aged-care",
    title: "What culturally appropriate aged care actually means",
    description:
      "Not a statement of values — a list of things that either happen in someone's home or do not. What to ask a provider before you commit.",
    publishedAt: "2026-08-18",
    readingMinutes: 5,
    category: "Culture",
    paragraphs: [
      "Almost every aged care provider says they deliver culturally sensitive care. Very few can tell you what that means on a Tuesday afternoon in someone's kitchen.",
      "It is worth being concrete, because the gap between the statement and the practice is where families get let down. Here is what to actually ask.",
      "Ask who prepares the food and how. If your parent eats halal, can the worker prepare halal food, and do they understand why separate utensils matter? A provider who has thought about this will answer immediately. One who has not will talk about respecting dietary requirements.",
      "Ask about gender matching for personal care, and specifically whether it is arranged by default or on request. There is a real difference. If your mother has to ask each time — or worse, has to explain why — it will not happen consistently.",
      "Ask which languages their workers actually speak in your suburb. Not organisation-wide. A provider can truthfully say their workforce speaks twenty languages and still have nobody in your area who speaks yours.",
      "Ask what happens during Ramadan. Fasting changes meal timing, medication timing, hydration and energy levels. A provider who adjusts care plans for it will say so. One who has not thought about it will say they are happy to accommodate.",
      "Ask about end of life. This is the hardest question and the most important one. Practices around dying, washing the body, and who is present differ enormously between communities, and getting it wrong is not something a family recovers from quickly.",
      "None of this is exotic or difficult. It is just specific. A provider who cannot be specific has not done the work.",
    ],
  },
  {
    slug: "agency-nursing-what-to-look-for",
    title: "Agency nursing: what to look for in an employer",
    description:
      "Pay rates are the easy comparison. These are the things that actually determine whether the job is liveable.",
    publishedAt: "2026-08-10",
    readingMinutes: 4,
    category: "Careers",
    paragraphs: [
      "Most agencies advertise a headline hourly rate. Fewer will tell you how often shifts get cancelled, whether travel is paid, or who answers the phone at 6am when something goes wrong.",
      "Ask when you get paid and how reliably. Weekly is better than fortnightly, and an agency that is vague about this is telling you something.",
      "Ask what happens when a shift is cancelled at short notice. Some agencies pay a cancellation rate; many do not. If you have arranged childcare around a shift, this is not a small question.",
      "Ask whether mandatory training is paid. You are required to complete it, so being expected to do it in your own time is effectively a pay cut.",
      "Ask whether travel between clients is paid, if you are doing community work. Unpaid travel can quietly consume an hour a day.",
      "Ask what happens if you decline a shift. At a decent agency, nothing. At others you will quietly stop being offered work, which nobody will admit to.",
      "And ask who you actually speak to. An agency where you are dealing with a different coordinator every week does not know you, which means it cannot match you well — and matching is most of what determines whether a shift goes smoothly.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
export function getAllPosts() {
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
