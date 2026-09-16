import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Container, Section } from "@/components/ui/Container";
import { CtaBand } from "@/components/blocks/CtaBand";
import { getAllPosts, getPost } from "@/lib/content/posts";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  const all = await getAllPosts();
  return all.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <>
      <Header />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <section className="border-b border-sand-200 bg-jade-100">
          <Container width="wide">
            <div className="py-12 sm:py-16">
              <p className="m-0">
                <Link href="/insights" className="font-semibold">
                  ← All insights
                </Link>
              </p>
              <p className="mt-6 mb-0 text-sm font-semibold uppercase tracking-[0.14em] text-gold-800">
                {post.category}
              </p>
              <h1 className="prose-measure mt-3 text-3xl sm:text-4xl">{post.title}</h1>
              <p className="mt-5 mb-0 text-ink-600">
                <time dateTime={post.publishedAt}>
                  {new Date(post.publishedAt).toLocaleDateString("en-AU", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
                {" · "}
                {post.readingMinutes} min read
              </p>
            </div>
          </Container>
        </section>
        <Section tone="sand">
          <Container width="wide">
            <div className="prose-measure space-y-5 text-lg text-ink-600">
              {post.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p className="prose-measure mt-10 rounded-card bg-gold-100 p-5 text-ink-900">
              This is general information, not advice about your situation. Program rules
              change — check{" "}
              <a href="https://www.myagedcare.gov.au" className="font-semibold">
                myagedcare.gov.au
              </a>{" "}
              or email us to talk about your own circumstances.
            </p>
          </Container>
        </Section>
        <CtaBand
          heading="Questions about your own situation?"
          body="A free, no-obligation conversation with someone who knows the system."
        />
      </main>
      <Footer />
    </>
  );
}
