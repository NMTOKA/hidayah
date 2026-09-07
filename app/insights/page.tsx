import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Container, Section } from "@/components/ui/Container";
import { getAllPosts } from "@/lib/content/posts";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Plain-language guides to Support at Home, aged care assessments, NDIS support and working in care.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const posts = await getAllPosts();
  return (
    <>
      <Header />
      <main id="main">
        <section className="border-b border-sand-200 bg-jade-100">
          <Container width="wide">
            <div className="py-14 sm:py-20">
              <h1 className="text-3xl sm:text-4xl">Insights</h1>
              <p className="prose-measure mt-5 text-lg text-ink-600">
                Plain-language guides to the things people ring us about. Written to be
                useful whether or not you ever become our client.
              </p>
            </div>
          </Container>
        </section>
        <Section tone="sand">
          <Container width="wide">
            <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-2">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/insights/${post.slug}`}
                    className="group flex h-full flex-col rounded-card border border-sand-200 bg-white p-6 no-underline shadow-card transition-colors hover:border-jade-500"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-800">
                      {post.category}
                    </span>
                    <h2 className="mt-2 text-xl group-hover:underline">{post.title}</h2>
                    <p className="mt-3 mb-0 text-ink-600">{post.description}</p>
                    <p className="mt-4 mb-0 text-sm text-ink-600">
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
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
