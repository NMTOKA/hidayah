/**
 * Seeds a fresh Sanity dataset from the typed content in content/.
 *
 *   npx tsx scripts/seed-sanity.ts
 *
 * Requires NEXT_PUBLIC_SANITY_PROJECT_ID and a write token in
 * SANITY_API_TOKEN. Safe to re-run: every document has a deterministic
 * id and is written with createOrReplace, so running twice produces the
 * same dataset rather than duplicates.
 *
 * Pass --dry to print what would be written without writing it.
 */
import { createClient } from "@sanity/client";
import { getFilePages } from "../lib/content/source";
import { getFileJobs } from "../lib/content/jobs";
import { getFilePosts } from "../lib/content/posts";
import { site } from "../lib/site";
import type { Block } from "../lib/content/types";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_API_TOKEN;
const dry = process.argv.includes("--dry");

if (!projectId) {
  console.error("NEXT_PUBLIC_SANITY_PROJECT_ID is not set. See README.");
  process.exit(1);
}
if (!token && !dry) {
  console.error("SANITY_API_TOKEN is not set. Create an editor token in Sanity → API.");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2026-09-01",
  useCdn: false,
});

/** Sanity requires a stable _key on every array item. */
let keyCounter = 0;
const key = () => `k${(keyCounter++).toString(36)}`;

/** Give every array member in a block a _key, and reshape pricing rows. */
function toSanityBlock(block: Block): Record<string, unknown> {
  const out: Record<string, unknown> = { ...block, _key: key() };

  for (const [field, value] of Object.entries(out)) {
    if (!Array.isArray(value)) continue;
    // Arrays of primitives (points, paragraphs, columns) need no keys.
    if (value.every((v) => typeof v === "string")) continue;
    out[field] = value.map((v) =>
      typeof v === "object" && v !== null ? { ...v, _key: key() } : v,
    );
  }

  // pricingTable rows are string[][] in the app, but Sanity cannot nest
  // arrays directly — the schema wraps each row in { cells: [...] }.
  if (block._type === "pricingTable") {
    out.rows = block.rows.map((cells) => ({ _key: key(), _type: "row", cells }));
  }

  return out;
}

/** Deterministic, readable document ids so re-seeding replaces cleanly. */
const docId = (prefix: string, slug: string) =>
  `${prefix}-${slug === "" ? "home" : slug.replace(/\//g, "-")}`;

async function main() {
  const pages = getFilePages();
  const jobs = getFileJobs();
  const posts = getFilePosts();

  const docs = [
    ...pages.map((p) => ({
      _id: docId("page", p.slug),
      _type: "page",
      title: p.title,
      // Sanity stores the homepage as "/" so the slug field is never empty.
      slug: { _type: "slug", current: p.slug === "" ? "/" : p.slug },
      description: p.description,
      blocks: p.blocks.map(toSanityBlock),
    })),
    ...jobs.map((j) => ({
      _id: docId("job", j.slug),
      _type: "job",
      ...j,
      slug: { _type: "slug", current: j.slug },
    })),
    ...posts.map((p) => ({
      _id: docId("post", p.slug),
      _type: "post",
      ...p,
      slug: { _type: "slug", current: p.slug },
    })),
    {
      _id: "siteSettings",
      _type: "siteSettings",
      phone: site.phone,
      email: site.email,
      abn: site.abn,
      tagline: site.tagline,
      positioning: site.positioning,
    },
  ];

  console.log(
    `${dry ? "[dry run] would seed" : "Seeding"} ${docs.length} documents ` +
      `(${pages.length} pages, ${jobs.length} jobs, ${posts.length} insights, 1 settings) ` +
      `into ${projectId}/${dataset}`,
  );

  if (dry) {
    for (const d of docs) console.log(`  ${d._type.padEnd(14)} ${d._id}`);
    return;
  }

  // One transaction: either the whole dataset seeds or none of it does.
  const tx = client.transaction();
  for (const doc of docs) tx.createOrReplace(doc as never);
  await tx.commit();

  console.log("✓ Seed complete.");
  console.log("  Review it at /studio, then set NEXT_PUBLIC_SANITY_PROJECT_ID");
  console.log("  in your deployment environment to switch the site over.");
}

main().catch((err) => {
  console.error("Seed failed:", err.message ?? err);
  process.exit(1);
});
