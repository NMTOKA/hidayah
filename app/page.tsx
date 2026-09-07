import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { getPage } from "@/lib/content/source";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("");
  return {
    title: page?.title,
    description: page?.description,
    alternates: { canonical: "/" },
  };
}

export default async function HomePage() {
  const page = await getPage("");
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
