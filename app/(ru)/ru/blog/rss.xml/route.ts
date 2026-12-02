import { buildRss } from "@/lib/blog/rss";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildRss("ru"), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
