/**
 * Site-wide configuration and information architecture.
 *
 * Every value here is real and checked. Keep it that way: this site's
 * readers do due diligence, and an invented figure or an unverified
 * registration claim on an aged care site is both a trust problem and a
 * compliance one.
 */

export const site = {
  name: "Hidayah Care Australia",
  shortName: "Hidayah",
  tagline: "Guided by care.",
  positioning: "Guidance you can trust, care that respects who you are.",
  /**
   * Registered with GoDaddy (5 Sep 2026). Canonicals, Open Graph URLs and
   * the sitemap all derive from this value.
   *
   * NOT yet pointed at Vercel: as of 11 Sep 2026 the domain serves a
   * separate GoDaddy site ("The HCA"). Attaching it here is the launch step
   * — see docs/ROADMAP.md Phase 6 before doing it.
   */
  url: "https://thehca.com.au",
  /**
   * The only published contact channel. There is deliberately no phone
   * number on the site (removed 16 Sep 2026), so every "call us" became
   * "email us" — including the fallback message when a form notification
   * could not be sent. Do not remove this without adding another channel.
   *
   * Mail for thehca.com.au is on Microsoft 365 (MX verified 11 Sep 2026),
   * and SPF authorises it via GoDaddy's secureserver.net include, which
   * chains to spf.protection.outlook.com. A role address rather than a
   * person's, so it outlasts any one mailbox. Not to be confused with
   * RESEND_FROM, the website's own sending identity.
   */
  email: "enquire@thehca.com.au",
  emailHref: "mailto:enquire@thehca.com.au",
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
    "An associated provider under the Aged Care Act 2024. We deliver domestic assistance on behalf of registered aged care providers.",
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
        label: "Domestic assistance",
        href: "/services/domestic-assistance",
        description: "Cleaning, laundry and a safe home for your clients",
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
  /* One partner type while we deliver domestic assistance only, so this
     links straight to it. Residential and disability pages are parked in
     `draftSectorPages` (content/pages/sectors.ts). */
  { label: "Who we partner with", href: "/sectors/home-care-providers" },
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
      { label: "Our team", href: "/about/team" },
      { label: "Our story", href: "/about/our-story" },
      { label: "Quality & governance", href: "/about/quality-and-safety" },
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
