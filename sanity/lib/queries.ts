import { groq } from "next-sanity";

/** Every block field the renderer needs, for any block type. */
const BLOCK_FIELDS = groq`
  _type,
  id,
  eyebrow,
  heading,
  intro,
  body,
  tone,
  note,
  points,
  paragraphs,
  columns,
  primaryHref,
  primaryLabel,
  primary { label, href },
  secondary { label, href },
  cta { label, href },
  stats[] { value, label },
  cards[] { audience, title, href, description },
  steps[] { title, body },
  items[] { q, a },
  "rows": rows[].cells
`;

export const PAGE_QUERY = groq`
  *[_type == "page" && slug.current == $slug][0] {
    title,
    description,
    "slug": slug.current,
    blocks[] { ${BLOCK_FIELDS} }
  }
`;

export const ALL_PAGES_QUERY = groq`
  *[_type == "page"] | order(slug.current asc) {
    title,
    description,
    "slug": slug.current,
    blocks[] { ${BLOCK_FIELDS} }
  }
`;

export const PAGE_SLUGS_QUERY = groq`
  *[_type == "page" && defined(slug.current)].slug.current
`;

export const JOBS_QUERY = groq`
  *[_type == "job"] | order(featured desc, postedAt desc) {
    "slug": slug.current,
    title, classification, basis, state, suburb, salary, summary,
    responsibilities, requirements, reference, featured,
    "postedAt": postedAt, "closesAt": closesAt
  }
`;

export const JOB_QUERY = groq`
  *[_type == "job" && slug.current == $slug][0] {
    "slug": slug.current,
    title, classification, basis, state, suburb, salary, summary,
    responsibilities, requirements, reference, featured,
    "postedAt": postedAt, "closesAt": closesAt
  }
`;

export const POSTS_QUERY = groq`
  *[_type == "post"] | order(publishedAt desc) {
    "slug": slug.current,
    title, description, category, readingMinutes, paragraphs,
    "publishedAt": publishedAt
  }
`;

export const POST_QUERY = groq`
  *[_type == "post" && slug.current == $slug][0] {
    "slug": slug.current,
    title, description, category, readingMinutes, paragraphs,
    "publishedAt": publishedAt
  }
`;

export const SITE_SETTINGS_QUERY = groq`
  *[_type == "siteSettings"][0] { phone, email, abn, tagline, positioning }
`;
