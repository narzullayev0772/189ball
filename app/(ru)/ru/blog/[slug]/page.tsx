import { notFound } from "next/navigation";

import { BlogPost } from "@/components/blog/blog-post";
import { getPost, pairedSlugs } from "@/lib/blog/posts";
import { buildPostMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pairedSlugs("ru").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const post = getPost("ru", (await params).slug);
  return post ? buildPostMetadata(post) : {};
}

export default async function Page({ params }: Props) {
  const post = getPost("ru", (await params).slug);
  if (!post) notFound();
  return <BlogPost post={post} />;
}
