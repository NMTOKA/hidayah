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
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

export const nav: NavItem[] = [
  {
    label: "Aged Care",
    href: "/aged-care",
    children: [
      {
        label: "Support at Home",
        href: "/aged-care/support-at-home",
        description: "Government-funded care in your own home",
      },
      {
        label: "Commonwealth Home Support (CHSP)",
        href: "/aged-care/chsp",
        description: "Entry-level help with everyday tasks",
      },
      {
        label: "Private Care",
        href: "/aged-care/private-care",
        description: "Self-funded support, no waiting list",
      },
      {
        label: "Culturally Responsive Care",
        href: "/aged-care/culturally-responsive-care",
        description: "Care that respects your faith, language and family",
      },
    ],
  },
  {
    label: "Disability & NDIS",
    href: "/disability-ndis",
    children: [
      { label: "For Participants", href: "/disability-ndis/participants" },
      {
        label: "For Coordinators & Plan Managers",
        href: "/disability-ndis/coordinators",
      },
    ],
  },
  {
    label: "For Providers",
    href: "/for-providers",
    children: [
      { label: "Aged Care Facilities", href: "/for-providers/aged-care-facilities" },
      { label: "Disability & Community", href: "/for-providers/disability-community" },
      { label: "Clinical Governance", href: "/for-providers/clinical-governance" },
    ],
  },
  {
    label: "Careers",
    href: "/careers",
    children: [
      { label: "Find a Job", href: "/careers/jobs" },
      { label: "Register With Us", href: "/careers/register" },
      { label: "Why Work With Hidayah", href: "/careers/why-hidayah" },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about/our-story" },
      { label: "Quality & Safety", href: "/about/quality-and-safety" },
      { label: "Our Team", href: "/about/team" },
      { label: "Locations", href: "/about/locations" },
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
  { label: "Refer a client", href: "/refer" },
  { label: "Refer a worker", href: "/refer-a-worker" },
];
