import { BlogIndex } from "@/components/blog/blog-index";
import { buildBlogMetadata } from "@/lib/metadata";

export const metadata = buildBlogMetadata("uz");

export default function Page() {
  return <BlogIndex locale="uz" />;
}
