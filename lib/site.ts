/**
 * Site-wide configuration and information architecture.
 *
 * PLACEHOLDERS: phone, ABN and the stat band are marked TODO.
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
  phone: "1300 000 000", // TODO: real 1300 number
  phoneHref: "tel:1300000000", // TODO
  // TODO: a working address. The domain above does not resolve yet.
  email: "hello@hidayahcareaustralia.com.au",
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
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

export const nav: NavItem[] = [
  {
    label: "Staffing",
    href: "/staffing",
    children: [
      {
        label: "Nurses",
        href: "/staffing/nurses",
        description: "Registered and Enrolled Nurses for shifts and roster lines",
      },
      {
        label: "Care staff",
        href: "/staffing/care-staff",
        description: "AINs, personal care workers and support workers",
      },
      {
        label: "How we credential",
        href: "/staffing/credentialing",
        description: "What every worker has completed before a first shift",
      },
      {
        label: "Culturally matched staff",
        href: "/staffing/culturally-matched-staff",
        description: "Workers matched to your residents' language and faith",
      },
    ],
  },
  {
    label: "Who we staff",
    href: "/sectors",
    children: [
      {
        label: "Residential aged care",
        href: "/sectors/residential-aged-care",
        description: "Facilities and nursing homes across Victoria",
      },
      {
        label: "Home care providers",
        href: "/sectors/home-care-providers",
        description: "Support at Home and CHSP providers",
      },
      {
        label: "Disability providers",
        href: "/sectors/disability-providers",
        description: "SIL, SDA and community services",
      },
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
  { label: "Request staff", href: "/contact" },
  { label: "Refer a worker", href: "/refer-a-worker" },
];
