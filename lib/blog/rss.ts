import { siteConfig } from "@/config/site";
import { dictionaries, type Locale, localeHref } from "@/locales";

import { getPosts, pairedSlugs } from "./posts";

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// RSS 2.0 for /blog/rss.xml and /ru/blog/rss.xml: Telegram bots, readers and Yandex pick posts up from here.
export function buildRss(locale: Locale) {
  const t = dictionaries[locale].blog;
  const blogUrl = new URL(
    localeHref(locale, siteConfig.pages.blog),
    siteConfig.url,
  ).toString();
  const paired = new Set(pairedSlugs(locale));
  const posts = getPosts(locale)
    .filter((p) => paired.has(p.slug))
    .slice(0, 50);
  const items = posts
    .map((p) => {
      const url = `${blogUrl}${p.slug}/`;
      return `<item><title>${esc(p.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(`${p.date}T09:00:00+05:00`).toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`;
    })
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(`${siteConfig.name} — ${t.title}`)}</title><link>${blogUrl}</link><description>${esc(t.description)}</description><language>${locale}</language><atom:link href="${blogUrl}rss.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
}
