import { defineType, defineField, defineArrayMember } from "sanity";
import { BLOCK_NAMES } from "./blocks";
import { CLASSIFICATIONS, EMPLOYMENT_BASES, AU_STATES } from "@/lib/content/types";

export const page = defineType({
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      description: "Shown in the browser tab and search results.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      description:
        "The URL path. Use a full path for nested pages, e.g. sectors/disability-providers. Leave as '/' for the homepage.",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "description",
      title: "Meta description",
      type: "text",
      rows: 3,
      description: "Shown in Google results. Keep under 155 characters.",
      validation: (r) => r.required().max(160),
    }),
    defineField({
      name: "blocks",
      title: "Page sections",
      type: "array",
      of: BLOCK_NAMES.map((name) => defineArrayMember({ type: name })),
      validation: (r) => r.required().min(1),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "slug.current" },
  },
});

export const job = defineType({
  name: "job",
  title: "Job",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "classification",
      type: "string",
      options: { list: [...CLASSIFICATIONS] },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "basis",
      title: "Employment basis",
      type: "string",
      options: { list: [...EMPLOYMENT_BASES] },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "state",
      type: "string",
      options: { list: [...AU_STATES] },
      validation: (r) => r.required(),
    }),
    defineField({ name: "suburb", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "salary",
      type: "string",
      description:
        "Publishing a range gets more applicants than 'competitive'. e.g. '$45 – $55 per hour + super'",
    }),
    defineField({ name: "summary", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({
      name: "responsibilities",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: "requirements",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: "reference",
      type: "string",
      description: "Internal reference, shown on the role and used in structured data.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "postedAt", type: "date", validation: (r) => r.required() }),
    defineField({
      name: "closesAt",
      type: "date",
      description: "Optional. Feeds validThrough in Google Jobs structured data.",
    }),
    defineField({ name: "featured", type: "boolean", initialValue: false }),
  ],
  orderings: [
    { title: "Newest first", name: "postedDesc", by: [{ field: "postedAt", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title", suburb: "suburb", state: "state" },
    prepare: ({ title, suburb, state }) => ({
      title,
      subtitle: [suburb, state].filter(Boolean).join(", "),
    }),
  },
});

export const post = defineType({
  name: "post",
  title: "Insight",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 3,
      validation: (r) => r.required().max(160),
    }),
    defineField({
      name: "category",
      type: "string",
      options: { list: ["NDIS", "Careers", "Culture"] },
      validation: (r) => r.required(),
    }),
    defineField({ name: "publishedAt", type: "date", validation: (r) => r.required() }),
    defineField({
      name: "readingMinutes",
      type: "number",
      validation: (r) => r.required().min(1).max(60),
    }),
    defineField({
      name: "paragraphs",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 4 })],
      validation: (r) => r.required().min(1),
    }),
  ],
  orderings: [
    { title: "Newest first", name: "pubDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: { select: { title: "title", subtitle: "category" } },
});

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  // A singleton — the Studio structure below exposes exactly one of these.
  fields: [
    // No phone number is published (Sep 2026) — email is the contact channel.
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "email", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "abn",
      title: "ABN",
      type: "string",
      description: "Required in the site footer.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "tagline", type: "string", initialValue: "Guided by care." }),
    defineField({
      name: "positioning",
      type: "text",
      rows: 2,
      initialValue: "Guidance you can trust, care that respects who you are.",
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});

export const documentTypes = [page, job, post, siteSettings];
