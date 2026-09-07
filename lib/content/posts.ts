import { posts as filePosts, type Post } from "@/content/posts";
import { safeFetch } from "@/sanity/lib/fetch";
import { POSTS_QUERY, POST_QUERY } from "@/sanity/lib/queries";

export async function getAllPosts(): Promise<Post[]> {
  const list = await safeFetch<Post[]>(POSTS_QUERY, {}, "POSTS");
  if (list?.length) return list;
  return [...filePosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getPost(slug: string): Promise<Post | undefined> {
  const post = await safeFetch<Post | null>(POST_QUERY, { slug }, "POST:" + slug);
  if (post) return post;
  return filePosts.find((p) => p.slug === slug);
}

export function getFilePosts(): Post[] {
  return filePosts;
}

export type { Post };
