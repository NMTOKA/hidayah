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
      "How to raise a concern about Hidayah Care Australia, what happens next, and how to escalate to the Aged Care Quality and Safety Commission or the NDIS Commission.",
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
        /* Phone and direct email come before the contact form, deliberately.
           The address is a real Microsoft 365 mailbox (live 11 Sep 2026), but
           the *form* still notifies nobody until RESEND_API_KEY and
           INBOX_COMPLAINTS are set in production. Once they are, the form can
           be listed as an equal option. */
        paragraphs: [
          "The fastest way is to call us on 0435 632 118 and say that you are making a complaint. You can also email nazirm@thehca.com.au, tell any of our staff, or use the contact form and choose \u201ca complaint or concern\u201d.",
          "You can do it yourself, or ask a family member, friend or advocate to do it for you.",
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
        body: "Call us on 0435 632 118, email nazirm@thehca.com.au, or use the contact form. Tell us it is a complaint and it will be handled as one.",
      },
    ],
  },

  {
    slug: "legal/privacy",
    title: "Privacy policy",
    description:
      "How Hidayah Care Australia collects, uses, stores and discloses your personal and health information under the Privacy Act 1988.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Privacy",
        heading: "Privacy policy",
        body:
          "This policy explains what we collect, why, who sees it, and what you can do about it. It is written to be readable rather than to protect us.",
      },
      {
        /* Interim statement. Everything below is true today and safe to show,
           but it is NOT the APP 1 policy — that must be drafted and reviewed
           by a lawyer before launch, and cannot be published as a template.
           Tracked in docs/ROADMAP.md Phase 5.

           Brief for the lawyer. The policy must satisfy Australian Privacy
           Principle 1 and specifically address: that Hidayah collects health
           information, which is sensitive information requiring explicit
           consent; what is collected from care recipients, job applicants and
           website visitors; the purposes of collection; disclosure to
           contracted workers, government agencies including Services Australia
           and My Aged Care, and to our technology suppliers; that form
           submissions are stored in Australia while some suppliers process
           data overseas; how long records are kept, given aged care record
           retention obligations; how to access and correct your information;
           and how to complain, including to the Office of the Australian
           Information Commissioner on 1300 363 992. It must also name the
           overseas disclosure involved in our hosting, content management and
           email suppliers. */
        _type: "richText",
        id: "handling",
        heading: "How we handle your information",
        paragraphs: [
          "We collect what you give us through the forms on this site: your name and contact details, the nature of your enquiry, and — if you choose to include it — information about someone's care needs. Where that describes a person's health, it is sensitive information under the Privacy Act 1988, so we ask for your consent explicitly before you submit rather than burying it in a policy.",
          "Form submissions are stored in a database hosted in Sydney, Australia. Some of the suppliers we use to run this site and send email process data outside Australia; our full policy will name them individually.",
          "We use what you send us to respond to you and to arrange the service you are asking about. We do not sell it, and we do not use it for marketing you have not asked for.",
          "You can ask us what we hold about you, ask us to correct it, or ask us to delete it, and we will tell you what we have done. Contact us and say what you want to know.",
          "If you are not satisfied with how we have handled your information, you can complain to the Office of the Australian Information Commissioner on 1300 363 992. You do not need to come to us first.",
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
    description: "Terms governing your use of the Hidayah Care Australia website.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Terms",
        heading: "Terms of use",
        body: "These terms cover use of this website. They are not a service agreement or a subcontract — those are separate documents, agreed in writing before any delivery begins.",
      },
      {
        /* Interim statement, true today. The full terms must be drafted and
           reviewed before launch and must cover: acceptance of terms; that
           website content is general information and not clinical, financial
           or legal advice; that funding figures and program descriptions
           reflect government policy at the time of writing and may change;
           intellectual property; third-party links; limitation of liability
           to the extent permitted by Australian Consumer Law; and governing
           law. It must be clear that nothing on the website constitutes a
           service agreement or an offer of a place. Tracked in
           docs/ROADMAP.md Phase 5. */
        _type: "richText",
        id: "using",
        heading: "Using this website",
        paragraphs: [
          "Everything on this site is general information. It is not clinical, financial or legal advice, and it is not a substitute for a conversation about a specific situation.",
          "Where we describe government programs, funding levels, price caps or regulatory obligations, we describe them as they stand at the time of writing. Aged care policy is changing quickly and these details do change — check the current position with the relevant department or regulator before relying on it.",
          "Nothing on this site is an offer, a service agreement or a subcontract. Any arrangement between Hidayah and a registered provider is set out in a written agreement, and any arrangement with a worker is set out in their contract of employment.",
          "The text, brand and design of this site belong to Hidayah Care Australia Pty Ltd. Links to other organisations are provided because they are useful; we do not control what they publish.",
          "These terms are governed by the law of Victoria, Australia.",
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
          "We target WCAG 2.2 Level AA, and Level AAA for body text contrast. Every change is type-checked, linted and built automatically before it ships, and accessibility is verified by hand \u2014 keyboard, zoom and automated auditing \u2014 before release.",
        points: [
          "Body text at 18px by default, scaling with your own browser settings",
          "Colour contrast verified for every text and background pairing",
          "Every function usable with a keyboard alone, with a visible focus indicator",
          "Meaning never carried by colour alone",
          "Headings, lists and landmarks structured for screen readers",
          /* Measured 11 Sep 2026: buttons, form fields and menu controls are all
             48px or more; the footer's text links are 19-27px and meet WCAG 2.2
             target size (2.5.8) through its spacing exception. Say only that. */
          "Buttons, form fields and menus at least 48 pixels tall, and every link meets the WCAG 2.2 minimum target size",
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
