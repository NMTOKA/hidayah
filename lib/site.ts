/**
 * Site-wide configuration and information architecture.
 *
 * Every value here is real and checked. Keep it that way: this site's
 * readers do due diligence, and an invented figure or an unverified
 * registration claim on a disability care site is both a trust problem and a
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
   * The primary contact channel.
   *
   * The phone number was removed site-wide on 16 Sep 2026 and then
   * reappeared in one place — the participant paragraph on the home
   * page — with a number that did not match the business's own
   * records. Both are now taken from `phone` below, so there is one
   * value to change rather than a number to hunt for.
   *
   * Mail for thehca.com.au is on Microsoft 365 (MX verified 11 Sep 2026),
   * and SPF authorises it via GoDaddy's secureserver.net include, which
   * chains to spf.protection.outlook.com. A role address rather than a
   * person's, so it outlasts any one mailbox. Not to be confused with
   * RESEND_FROM, the website's own sending identity.
   */
  email: "admin@thehca.com.au",
  emailHref: "mailto:admin@thehca.com.au",
  /**
   * Confirmed against the business's records 19 Dec 2026, replacing a
   * number that had been wrong on the home page. Published for
   * participants and families, who should not have to use a form to
   * reach a person. `phoneHref` strips the spaces because tel: wants
   * the dialable string, not the readable one.
   */
  phone: "0426 940 929",
  phoneHref: "tel:+61426940929",
  /** Verified against the ABR: checksum valid, active from 18 Aug 2026. */
  abn: "68 701 505 857",
  /**
   * The registered legal entity. This is what the ABN belongs to, and
   * what must appear alongside it — it is NOT the same as `name` above.
   * See the naming note in the README before changing either.
   */
  legalEntity: "Hidayah Care Australia Pty Ltd",
  /**
   * The registered name, used where formal identification is expected —
   * service agreements, complaints escalation, regulator-facing pages.
   * Confirmed Dec 2026: this is the Pty Ltd name, and it is the same as
   * `legalEntity`. Kept as a separate field so those pages do not have to
   * change again if a trading name is registered later.
   */
  registeredBusinessName: "Hidayah Care Australia Pty Ltd",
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
   * We deliver supports under our own supervision rather than supplying
   * workers to a host to direct, which may put
   * us outside the scheme. Unconfirmed until the Labour Hire Authority
   * says so (1300 545 200), so the footer stays silent on licensing
   * rather than asserting a status either way.
   */
  labourHireApplies: null as boolean | null,
  /** Accurate today, and the thing providers actually need to know. */
  deliveryModelStatement:
    "We deliver NDIS supports under subcontract to registered providers, using our own workers under our own supervision, and directly for self- and plan-managed participants.",
  /**
   * NDIS registration with the Quality and Safeguards Commission.
   *
   * "applied" until the Commission grants it. Never state or imply
   * registration before then — a provider checking the register will find
   * nothing, and it is the fastest way to lose a partnership.
   *
   * ⚠️ Registration is NOT optional for every support. Since 1 July 2026
   * supported independent living requires registration regardless of how a
   * participant's plan is managed, and the transition pathway covers only
   * providers already delivering SIL before that date — which cannot
   * include us (ABN active 18 Aug 2026). So no SIL until this is granted;
   * the page is written and parked in `draftServicePages`.
   *
   * Until then we work with self- and plan-managed participants on supports
   * that do not require registration, and as a subcontractor to registered
   * providers.
   */
  ndisRegistration: "applied" as "applied" | "registered" | null,
  /** Set once granted. Null while `ndisRegistration` is "applied". */
  ndisRegistrationNumber: null as string | null,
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
        label: "Domestic assistance & household tasks",
        href: "/services/domestic-assistance",
        description: "Cleaning, laundry and a safe home",
      },
      {
        label: "Personal care",
        href: "/services/personal-care",
        description: "Showering, dressing, mobility and daily living support",
      },
      {
        label: "Community access & social support",
        href: "/services/community-access",
        description: "Appointments, shopping and getting out of the house",
      },
      {
        label: "Culturally responsive care",
        href: "/services/culturally-responsive-care",
        description: "Matched to language, faith and gender preferences",
      },
      {
        label: "How we work together",
        href: "/services/how-we-work-together",
        description: "The subcontract relationship, and who carries what",
      },
      {
        label: "How we evidence compliance",
        href: "/services/compliance",
        description: "Screening, Code of Conduct and audit-ready records",
      },
    ],
  },
  /* Two audiences now. Providers who subcontract to us, and NDIS
     participants who come to us directly — they need different pages and
     a different voice, so they get separate entries rather than one page
     trying to address both. */
  {
    label: "Partners",
    href: "/sectors",
    children: [
      {
        label: "Disability providers",
        href: "/sectors/disability-providers",
        description: "NDIS providers subcontracting support delivery",
      },
      {
        label: "Support coordinators",
        href: "/sectors/support-coordinators",
        description: "Referring a self- or plan-managed participant",
      },
    ],
  },
  {
    label: "For participants",
    href: "/ndis/for-participants",
    description: "NDIS participants and families — come to us directly",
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
