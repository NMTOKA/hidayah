import { defineType, defineField, defineArrayMember } from "sanity";

/**
 * Page-builder blocks.
 *
 * These mirror the `Block` union in lib/content/types.ts one-for-one.
 * If you add a block here, add it to that union and to BlockRenderer —
 * the renderer's switch is exhaustive, so TypeScript will tell you.
 */

/** Tones a block may sit on. Blocks that render dark ink text must not
 *  offer jade-dark: dark ink on a dark ground is unreadable. */
const LIGHT_TONES = [
  { title: "Sand (default)", value: "sand" },
  { title: "Jade tint", value: "jade-tint" },
  { title: "Gold tint", value: "gold-tint" },
];

const toneField = defineField({
  name: "tone",
  title: "Background tone",
  type: "string",
  options: { list: LIGHT_TONES },
  initialValue: "sand",
});

const idField = defineField({
  name: "id",
  title: "Section ID",
  type: "string",
  description:
    "Used for the heading's aria-labelledby and as an anchor link. Lowercase, no spaces.",
});

const ctaField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "object",
    fields: [
      defineField({ name: "label", type: "string", validation: (r) => r.required() }),
      defineField({ name: "href", type: "string", validation: (r) => r.required() }),
    ],
  });

export const hero = defineType({
  name: "hero",
  title: "Hero",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", type: "string" }),
    defineField({ name: "heading", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "body",
      type: "text",
      rows: 4,
      validation: (r) => r.required(),
    }),
    ctaField("primary", "Primary button"),
    ctaField("secondary", "Secondary button"),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title ?? "Hero", subtitle: "Hero" }),
  },
});

export const statBand = defineType({
  name: "statBand",
  title: "Stat band",
  type: "object",
  description:
    "Only publish real, verifiable figures. Invented statistics on a disability care site are a trust problem.",
  fields: [
    defineField({
      name: "stats",
      type: "array",
      validation: (r) => r.required().min(2).max(4),
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "value", type: "string", validation: (r) => r.required() }),
            defineField({ name: "label", type: "string", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Stat band" }) },
});

export const serviceGrid = defineType({
  name: "serviceGrid",
  title: "Service grid",
  type: "object",
  fields: [
    idField,
    defineField({ name: "heading", type: "string", validation: (r) => r.required() }),
    defineField({ name: "intro", type: "text", rows: 3 }),
    toneField,
    defineField({
      name: "cards",
      type: "array",
      validation: (r) => r.required().min(1),
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "audience",
              type: "string",
              description: "Small label above the title, e.g. 'For participants & families'",
            }),
            defineField({ name: "title", type: "string", validation: (r) => r.required() }),
            defineField({ name: "href", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "description",
              type: "text",
              rows: 3,
              validation: (r) => r.required(),
            }),
          ],
          preview: { select: { title: "title", subtitle: "href" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title ?? "Service grid", subtitle: "Service grid" }),
  },
});

export const featureSplit = defineType({
  name: "featureSplit",
  title: "Feature split",
  type: "object",
  fields: [
    idField,
    defineField({ name: "eyebrow", type: "string" }),
    defineField({ name: "heading", type: "string", validation: (r) => r.required() }),
    defineField({ name: "body", type: "text", rows: 4, validation: (r) => r.required() }),
    toneField,
    defineField({
      name: "points",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (r) => r.required().min(1),
    }),
    ctaField("cta", "Button"),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title ?? "Feature split", subtitle: "Feature split" }),
  },
});

export const stepProcess = defineType({
  name: "stepProcess",
  title: "Step process",
  type: "object",
  fields: [
    idField,
    defineField({ name: "heading", type: "string", validation: (r) => r.required() }),
    defineField({ name: "intro", type: "text", rows: 3 }),
    toneField,
    defineField({
      name: "steps",
      type: "array",
      validation: (r) => r.required().min(2).max(5),
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", validation: (r) => r.required() }),
            defineField({ name: "body", type: "text", rows: 3, validation: (r) => r.required() }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title ?? "Step process", subtitle: "Step process" }),
  },
});

export const faqAccordion = defineType({
  name: "faqAccordion",
  title: "FAQ accordion",
  type: "object",
  fields: [
    idField,
    defineField({ name: "heading", type: "string", validation: (r) => r.required() }),
    toneField,
    defineField({
      name: "items",
      type: "array",
      validation: (r) => r.required().min(1),
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "q", title: "Question", type: "string", validation: (r) => r.required() }),
            defineField({ name: "a", title: "Answer", type: "text", rows: 4, validation: (r) => r.required() }),
          ],
          preview: { select: { title: "q" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title ?? "FAQ", subtitle: "FAQ accordion" }),
  },
});

export const richText = defineType({
  name: "richText",
  title: "Rich text",
  type: "object",
  fields: [
    idField,
    defineField({ name: "heading", type: "string" }),
    toneField,
    defineField({
      name: "paragraphs",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 4 })],
      validation: (r) => r.required().min(1),
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title ?? "Rich text", subtitle: "Rich text" }),
  },
});

export const pricingTable = defineType({
  name: "pricingTable",
  title: "Pricing / comparison table",
  type: "object",
  fields: [
    idField,
    defineField({ name: "heading", type: "string", validation: (r) => r.required() }),
    defineField({ name: "intro", type: "text", rows: 3 }),
    toneField,
    defineField({
      name: "columns",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (r) => r.required().min(2),
    }),
    defineField({
      name: "rows",
      type: "array",
      description: "Each row must have the same number of cells as there are columns.",
      of: [
        defineArrayMember({
          type: "object",
          name: "row",
          fields: [
            defineField({
              name: "cells",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
          ],
          preview: {
            select: { cells: "cells" },
            prepare: ({ cells }) => ({ title: (cells ?? [])[0] ?? "Row" }),
          },
        }),
      ],
    }),
    defineField({
      name: "note",
      type: "text",
      rows: 3,
      description:
        "Footnote below the table. Use it to state where figures come from and when they were last checked.",
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title ?? "Table", subtitle: "Pricing table" }),
  },
});

export const ctaBand = defineType({
  name: "ctaBand",
  title: "CTA band",
  type: "object",
  fields: [
    defineField({ name: "heading", type: "string", validation: (r) => r.required() }),
    defineField({ name: "body", type: "text", rows: 3 }),
    defineField({ name: "primaryHref", type: "string", initialValue: "/contact" }),
    defineField({ name: "primaryLabel", type: "string", initialValue: "Book a free consultation" }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title ?? "CTA", subtitle: "CTA band" }),
  },
});

export const blockTypes = [
  hero,
  statBand,
  serviceGrid,
  featureSplit,
  stepProcess,
  faqAccordion,
  richText,
  pricingTable,
  ctaBand,
];

export const BLOCK_NAMES = blockTypes.map((b) => b.name);
