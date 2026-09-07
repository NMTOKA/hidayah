import type { PageDoc } from "@/lib/content/types";

/**
 * Legal cluster.
 *
 * These are substantive drafts, not legal advice. Privacy and Terms must
 * be reviewed by a lawyer before launch — the privacy policy in particular,
 * because Hidayah collects health information, which is *sensitive
 * information* under the Privacy Act 1988 and carries stricter obligations
 * than ordinary personal information.
 *
 * The feedback and complaints page is a regulatory requirement under the
 * Aged Care Act 2024, and must name the external escalation paths.
 */
export const legalPages: PageDoc[] = [
  {
    slug: "legal/feedback-and-complaints",
    title: "Feedback and complaints",
    description:
      "How to raise a concern about Hidayah Health Care Australia, what happens next, and how to escalate to the Aged Care Quality and Safety Commission or the NDIS Commission.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Feedback and complaints",
        heading: "Telling us something is wrong will never affect your care.",
        body:
          "That is not a reassurance we offer lightly — it is the single most common fear people have about complaining, and it is the reason problems go unreported until they become serious.",
        primary: { href: "/contact", label: "Make a complaint" },
      },
      {
        _type: "richText",
        id: "how",
        heading: "How to raise something with us",
        paragraphs: [
          "You can tell any of our staff, call our office, email us, or use the contact form. You can do it yourself or ask a family member, friend or advocate to do it for you.",
          "You can complain anonymously. It limits what we can tell you afterwards, but we will still investigate.",
          "If you need an interpreter, tell us and we will arrange one at no cost to you. You can also call the Translating and Interpreting Service on 131 450 and ask them to phone us.",
        ],
      },
      {
        _type: "stepProcess",
        heading: "What happens after you tell us",
        tone: "jade-tint",
        steps: [
          {
            title: "We acknowledge it",
            body: "Within two business days, so you know it has been received and by whom.",
          },
          {
            title: "We look into it",
            body: "A named person investigates. They will contact you if they need to understand more.",
          },
          {
            title: "We respond",
            body: "Within 30 days, in writing if you want it in writing, explaining what we found and what we are doing.",
          },
          {
            title: "You can escalate",
            body: "If you are not satisfied, you can go to the regulator. You can also go to them at any point without coming to us first.",
          },
        ],
      },
      {
        _type: "featureSplit",
        id: "external",
        eyebrow: "Going outside Hidayah",
        heading: "You do not have to come to us first.",
        body:
          "These are free, independent, and available to you whether or not you have raised the issue with us.",
        tone: "gold-tint",
        points: [
          "Aged Care Quality and Safety Commission — 1800 951 822, agedcarequality.gov.au",
          "NDIS Quality and Safeguards Commission — 1800 035 544, ndiscommission.gov.au",
          "Older Persons Advocacy Network (OPAN) — 1800 700 600, free and independent advocacy",
          "Translating and Interpreting Service — 131 450",
          "Office of the Australian Information Commissioner, for privacy complaints — 1300 363 992",
        ],
      },
      {
        _type: "richText",
        id: "advocates",
        heading: "Getting help to complain",
        paragraphs: [
          "If you would rather not do this alone, an advocate can speak on your behalf. OPAN provides free, independent advocacy for older people on 1800 700 600, and there are similar services for NDIS participants.",
          "An advocate does not work for us and is not on our side. That is the point of them.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Want to raise something now?",
        body: "Use the contact form, or call us. Tell us it is a complaint and it will be handled as one.",
      },
    ],
  },

  {
    slug: "legal/privacy",
    title: "Privacy policy",
    description:
      "How Hidayah Health Care Australia collects, uses, stores and discloses your personal and health information under the Privacy Act 1988.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Privacy",
        heading: "Privacy policy",
        body:
          "This policy explains what we collect, why, who sees it, and what you can do about it. It is written to be readable rather than to protect us.",
      },
      {
        _type: "richText",
        id: "draft",
        heading: "Legal review required before publication",
        paragraphs: [
          "TODO — this policy must be drafted and reviewed by a lawyer before launch. It cannot be published as a template.",
          "It must satisfy Australian Privacy Principle 1 and specifically address: that Hidayah collects health information, which is sensitive information requiring explicit consent; what is collected from care recipients, job applicants and website visitors; the purposes of collection; disclosure to contracted workers, government agencies including Services Australia and My Aged Care, and to our technology suppliers; that form submissions are stored in Australia while some suppliers process data overseas; how long records are kept, given aged care record retention obligations; how to access and correct your information; and how to complain, including to the Office of the Australian Information Commissioner on 1300 363 992.",
          "It must also name the overseas disclosure involved in our hosting, content management and email suppliers.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Questions about your information?",
        body: "Ask us what we hold about you and we will tell you.",
      },
    ],
  },

  {
    slug: "legal/terms",
    title: "Terms of use",
    description: "Terms governing your use of the Hidayah Health Care Australia website.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Terms",
        heading: "Terms of use",
        body: "These terms cover use of this website. They are not your service agreement — that is a separate document you will receive before care begins.",
      },
      {
        _type: "richText",
        id: "draft",
        heading: "Legal review required before publication",
        paragraphs: [
          "TODO — draft and review before launch. Must cover: acceptance of terms; that website content is general information and not clinical, financial or legal advice; that funding figures and program descriptions reflect government policy at the time of writing and may change; intellectual property; third-party links; limitation of liability to the extent permitted by Australian Consumer Law; and governing law.",
          "It must be clear that nothing on the website constitutes a service agreement or an offer of a place.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Need to talk to a person instead?",
        body: "Nothing on this site replaces a conversation about your situation.",
      },
    ],
  },

  {
    slug: "legal/accessibility",
    title: "Accessibility",
    description:
      "Our commitment to WCAG 2.2 AA, what we have built for accessibility, and how to tell us when something on this site does not work for you.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Accessibility",
        heading: "If this site does not work for you, that is our problem to fix.",
        body:
          "We provide services to older people and to people with disability. A website they cannot use would be a poor advertisement for our understanding of either.",
        primary: { href: "/contact", label: "Report an accessibility problem" },
      },
      {
        _type: "featureSplit",
        id: "built",
        eyebrow: "What we have built in",
        heading: "How this site is made accessible.",
        body:
          "We target WCAG 2.2 Level AA, and Level AAA for body text contrast. Accessibility checks run automatically on every change we deploy.",
        points: [
          "Body text at 18px by default, scaling with your own browser settings",
          "Colour contrast verified for every text and background pairing",
          "Every function usable with a keyboard alone, with a visible focus indicator",
          "Meaning never carried by colour alone",
          "Headings, lists and landmarks structured for screen readers",
          "Tap targets at least 48 pixels",
          "Motion reduced automatically if your device requests it",
          "Text reflows without horizontal scrolling at 200% zoom",
        ],
      },
      {
        _type: "richText",
        id: "tell",
        heading: "Tell us when we get it wrong",
        tone: "jade-tint",
        paragraphs: [
          "Automated testing does not catch everything, and we would rather hear about a problem than assume there is not one.",
          "If any part of this site is difficult to use, contact us and describe what happened and what you were using — a screen reader, magnification, keyboard only, voice control. We will fix it and tell you when it is done.",
          "If you need information from this site in another format — large print, an alternative language, or read to you over the phone — ask and we will provide it.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Something on this site not working?",
        body: "Tell us what happened and what you were using. We will fix it.",
      },
    ],
  },
];
