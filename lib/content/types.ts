/**
 * Content model.
 *
 * These types mirror the Sanity schemas one-for-one. Content currently
 * lives in typed files under `content/`, which means the site renders
 * real content today without waiting on a Sanity project to be created.
 * When Sanity is provisioned, only `lib/content/source.ts` changes —
 * every page and block component stays exactly as it is.
 */

export type Block =
  | { _type: "hero"; eyebrow?: string; heading: string; body: string;
      primary?: Cta; secondary?: Cta }
  | { _type: "statBand"; stats: { value: string; label: string }[] }
  | { _type: "serviceGrid"; id?: string; heading: string; intro?: string;
      tone?: LightSectionTone; cards: ServiceCard[] }
  | { _type: "featureSplit"; id?: string; eyebrow?: string; heading: string;
      body: string; points: string[]; cta?: Cta; tone?: LightSectionTone }
  | { _type: "stepProcess"; id?: string; heading: string; intro?: string;
      tone?: LightSectionTone; steps: { title: string; body: string }[] }
  | { _type: "faqAccordion"; id?: string; heading: string; tone?: LightSectionTone;
      items: { q: string; a: string }[] }
  | { _type: "richText"; id?: string; heading?: string; tone?: LightSectionTone;
      paragraphs: string[] }
  | { _type: "pricingTable"; id?: string; heading: string; intro?: string;
      note?: string; tone?: LightSectionTone;
      columns: string[]; rows: string[][] }
  | { _type: "ctaBand"; heading: string; body?: string;
      primaryHref?: string; primaryLabel?: string };

export type Cta = { href: string; label: string };
/** Tones a block may sit on. Blocks that render dark ink text accept
 * only LightSectionTone — putting them on jade-dark is unreadable, so
 * the type forbids it rather than leaving it to review. */
export type LightSectionTone = "sand" | "jade-tint" | "gold-tint";
export type SectionTone = LightSectionTone | "jade-dark";
export type ServiceCard = {
  title: string;
  href: string;
  description: string;
  audience?: string;
};

export type PageDoc = {
  /** URL path without leading slash, e.g. "sectors/disability-providers" */
  slug: string;
  title: string;
  /** Meta description. Keep under ~155 characters. */
  description: string;
  blocks: Block[];
};

/** Job board. Mirrors the Sanity `job` document. */
export type Job = {
  slug: string;
  title: string;
  classification: Classification;
  basis: EmploymentBasis;
  state: AuState;
  suburb: string;
  salary?: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  reference: string;
  postedAt: string; // ISO date
  closesAt?: string;
  featured?: boolean;
};

export const CLASSIFICATIONS = [
  "Nursing",
  "Support work",
  "Disability support",
  "Allied health",
  "Corporate",
] as const;
export type Classification = (typeof CLASSIFICATIONS)[number];

export const EMPLOYMENT_BASES = [
  "Casual",
  "Part time",
  "Full time",
  "Contract",
] as const;
export type EmploymentBasis = (typeof EMPLOYMENT_BASES)[number];

export const AU_STATES = [
  "NSW", "VIC", "QLD", "WA", "SA", "TAS", "ACT", "NT",
] as const;
export type AuState = (typeof AU_STATES)[number];
