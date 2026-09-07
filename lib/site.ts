/**
 * Site-wide configuration and information architecture.
 *
 * PLACEHOLDERS: email, domain and the stat band are still marked TODO.
 * These must be replaced with real values before launch —
 * publishing invented statistics on an aged care site is both a
 * trust problem and, for registration claims, a compliance one.
 */

export const site = {
  name: "Hidayah Care Australia",
  shortName: "Hidayah",
  tagline: "Guided by care.",
  positioning: "Guidance you can trust, care that respects who you are.",
  /**
   * TODO: the brand changed to match the ABR record, so this domain no
   * longer fits. hidayahhealthcare.com.au also returns NXDOMAIN — it was
   * never registered. Likely wants to be hidayahcareaustralia.com.au.
   * Update here and in Resend once decided.
   */
  url: "https://hidayahcareaustralia.com.au",
  phone: "0435 632 118",
  /* E.164 so the link works from overseas and while roaming, which a
     national display format does not. */
  phoneHref: "tel:+61435632118",
  /**
   * TODO: NOT YET DELIVERABLE. hidayahcareaustralia.com.au returns
   * NXDOMAIN — the domain is not registered, so mail to this address
   * bounces. Register the domain and set up a mailbox before relying on
   * it, or before quoting it to anyone.
   */
  email: "admin@hidayahcareaustralia.com.au",
  /** Verified against the ABR: checksum valid, active from 18 Aug 2026. */
  abn: "68 701 505 857",
  /**
   * The registered legal entity. This is what the ABN belongs to, and
   * what must appear alongside it — it is NOT the same as `name` above.
   * See the naming note in the README before changing either.
   */
  legalEntity: "Hidayah Care Australia Pty Ltd",
  /**
   * The full business name registered against the ABN. Use this where a
   * formal identification is expected — service agreements, complaints
   * escalation, regulator-facing pages — rather than the short brand.
   */
  registeredBusinessName:
    "Hidayah Care Australia Aged Care & Disability Support",
  /**
   * Victorian labour hire licence number.
   *
   * Hosts are legally obliged to verify providers on the LHA register
   * before engaging them, so this is a sales asset as much as a
   * compliance one. Leave null until the licence is granted — the
   * footer and staffing pages render an honest "application in
   * progress" line rather than a fabricated number.
   *
   * TODO: set once the Labour Hire Authority grants the licence.
   */
  labourHireLicence: null as string | null,
  /**
   * Whether Victorian labour hire licensing applies to us at all.
   *
   * As an associated provider we deliver services under our own
   * supervision rather than supplying workers to a host, which may put
   * us outside the scheme. Unconfirmed until the Labour Hire Authority
   * says so (1300 545 200), so the footer stays silent on licensing
   * rather than asserting a status either way.
   */
  labourHireApplies: null as boolean | null,
  /** Accurate today, and the thing providers actually need to know. */
  associatedProviderStatement:
    "An associated provider under the Aged Care Act 2024. We deliver funded aged care services on behalf of registered providers.",
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

export const nav: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "How we work together",
        href: "/services/how-we-work-together",
        description: "The subcontract relationship, and who carries what",
      },
      {
        label: "Personal care & daily living",
        href: "/services/personal-care",
        description: "Direct care delivered to your clients",
      },
      {
        label: "Nursing services",
        href: "/services/nursing",
        description: "Clinical care by our Registered and Enrolled Nurses",
      },
      {
        label: "Culturally responsive care",
        href: "/services/culturally-responsive-care",
        description: "Matched to your clients' language, faith and preferences",
      },
      {
        label: "How we evidence compliance",
        href: "/services/compliance",
        description: "Screening, Code of Conduct and audit-ready records",
      },
    ],
  },
  {
    label: "Who we partner with",
    href: "/sectors",
    children: [
      { label: "Residential aged care", href: "/sectors/residential-aged-care" },
      { label: "Home care providers", href: "/sectors/home-care-providers" },
      { label: "Disability providers", href: "/sectors/disability-providers" },
    ],
  },
  {
    label: "Careers",
    href: "/careers",
    children: [
      { label: "Find a job", href: "/careers/jobs" },
      { label: "Register with us", href: "/careers/register" },
      { label: "Why work with Hidayah", href: "/careers/why-hidayah" },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our story", href: "/about/our-story" },
      { label: "Quality & governance", href: "/about/quality-and-safety" },
      { label: "Our team", href: "/about/team" },
      { label: "Where we work", href: "/about/locations" },
    ],
  },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms of Use", href: "/legal/terms" },
  { label: "Feedback & Complaints", href: "/legal/feedback-and-complaints" },
  { label: "Accessibility", href: "/legal/accessibility" },
];

export const utilityNav: NavItem[] = [
  { label: "Discuss a partnership", href: "/contact" },
  { label: "Refer a worker", href: "/refer-a-worker" },
];
