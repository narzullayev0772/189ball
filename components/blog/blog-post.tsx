import "katex/dist/katex.min.css";

import { siteConfig } from "@/config/site";
import { renderMdx } from "@/lib/blog/mdx";
import { type Post, relatedPosts } from "@/lib/blog/posts";
import { dictionaries, localeHref, localePath } from "@/locales";

import { Subpage } from "../subpage";
import { formatDate } from "./date";
import { postComponents } from "./post-components";

export async function BlogPost({ post }: { post: Post }) {
  const { locale } = post;
  const t = dictionaries[locale].blog;
  const blogUrl = new URL(
    localeHref(locale, siteConfig.pages.blog),
    siteConfig.url,
  ).toString();
  const url = `${blogUrl}${post.slug}/`;
  const related = relatedPosts(post);
  const content = await renderMdx(post.body, postComponents(locale));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: url,
        inLanguage: locale,
        datePublished: post.date,
        dateModified: post.updated,
        image: `${url}og.png`,
        keywords: post.tags.join(", "),
        author: { "@id": `${siteConfig.url}/#organization` },
        publisher: { "@id": `${siteConfig.url}/#organization` },
        citation: post.sources.map((s) => s.url),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: siteConfig.name,
            item: new URL(localePath[locale], siteConfig.url).toString(),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t.breadcrumb,
            item: blogUrl,
          },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <Subpage locale={locale}>
      <script
        type="application/ld+json"
        // Built from our own frontmatter; "<" escaped so it cannot close the tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <article className="mx-auto max-w-2xl px-4 py-12 sm:py-16">
        <nav className="text-muted-foreground mb-6 text-sm">
          <a
            href={localeHref(locale, siteConfig.pages.blog)}
            className="hover:text-foreground"
          >
            ← {t.breadcrumb}
          </a>
        </nav>
        <h1 className="font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
          {post.title}
        </h1>
        <p className="text-muted-foreground mt-4 text-sm">
          {t.published}:{" "}
          <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
          {post.updated !== post.date && (
            <>
              {" · "}
              {t.updated}:{" "}
              <time dateTime={post.updated}>
                {formatDate(post.updated, locale)}
              </time>
            </>
          )}
        </p>
        <div className="post-body mt-10">{content}</div>
        {post.sources.length > 0 && (
          <section className="mt-12 border-t pt-6">
            <h2 className="font-display text-lg font-semibold">{t.sources}</h2>
            <ul className="text-muted-foreground mt-3 flex flex-col gap-2 text-sm">
              {post.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground underline"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        {related.length > 0 && (
          <section className="mt-12 border-t pt-6">
            <h2 className="font-display text-lg font-semibold">{t.related}</h2>
            <ul className="mt-3 flex flex-col gap-4">
              {related.map((p) => (
                <li key={p.slug}>
                  <a
                    href={`${localeHref(locale, siteConfig.pages.blog)}${p.slug}/`}
                    className="hover:text-brand font-semibold text-balance"
                  >
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </Subpage>
  );
}
