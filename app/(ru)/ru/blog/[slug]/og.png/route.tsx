import { getPost, pairedSlugs } from "@/lib/blog/posts";
import { renderOgImage } from "@/lib/og-image";

// A real .png file per post (out/blog/<slug>/og.png), so hosts send image/png without header rules.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return pairedSlugs("ru").map((slug) => ({ slug }));
}

export async function GET(
  _: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const post = getPost("ru", (await params).slug);
  if (!post) return new Response("Not found", { status: 404 });
  return renderOgImage("ru", post);
}
