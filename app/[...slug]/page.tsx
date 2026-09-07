import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { getPage, getStaticPageSlugs } from "@/lib/content/source";

/** Every content page is statically generated at build time. */
export async function generateStaticParams() {
  const slugs = await getStaticPageSlugs();
  return slugs.map((slug) => ({ slug: slug.split("/") }));
}

/** Anything not in the content registry is a genuine 404. */
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/[...slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug.join("/"));
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: { title: page.title, description: page.description },
  };
}

export default async function ContentPage({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const page = await getPage(slug.join("/"));
  if (!page) notFound();

  return (
    <>
      <Header />
      <main id="main">
        <BlockRenderer blocks={page.blocks} />
      </main>
      <Footer />
    </>
  );
}
