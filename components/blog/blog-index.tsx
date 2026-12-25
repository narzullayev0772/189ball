import { siteConfig } from "@/config/site";
import { getPosts, pairedSlugs } from "@/lib/blog/posts";
import { breadcrumbList } from "@/lib/breadcrumb";
import { dictionaries, type Locale, localeHref } from "@/locales";

import { Subpage } from "../subpage";
import { formatDate } from "./date";

export function BlogIndex({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].blog;
  const paired = new Set(pairedSlugs(locale));
  const posts = getPosts(locale).filter((p) => paired.has(p.slug));
  const base = localeHref(locale, siteConfig.pages.blog);

  return (
    <Subpage locale={locale}>
      <script
        type="application/ld+json"
        // Our own dictionary content; "<" escaped so it cannot close the tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            ...breadcrumbList(locale, t.breadcrumb, siteConfig.pages.blog),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <div className="max-w-container mx-auto flex flex-col gap-12 px-4 py-12 sm:py-16">
        <div className="flex max-w-2xl flex-col gap-4">
          <h1 className="font-display text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
            {t.title}
          </h1>
          <p className="text-muted-foreground text-lg text-pretty">
            {t.description}
          </p>
          <a
            href={`${base}rss.xml`}
            className="text-brand self-start text-sm font-semibold hover:underline"
          >
            {t.rss}
          </a>
        </div>
        {posts.length === 0 ? (
          <p className="text-muted-foreground">{t.empty}</p>
        ) : (
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug} className="border-t py-6">
                <article className="flex flex-col gap-3">
                  <time
                    dateTime={post.date}
                    className="text-muted-foreground text-sm"
                  >
                    {formatDate(post.date, locale)}
                  </time>
                  <h2 className="font-display text-lg leading-snug font-semibold text-balance">
                    <a
                      href={`${base}${post.slug}/`}
                      className="hover:text-brand"
                    >
                      {post.title}
                    </a>
                  </h2>
                  <p className="text-muted-foreground text-pretty">
                    {post.description}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Subpage>
  );
}
