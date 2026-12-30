import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { getPost, pairedSlugs } from "@/lib/blog/posts";
import { type Locale, localeHref } from "@/locales";

// Static export: prerender to out/sitemap.xml at build time.
export const dynamic = "force-static";

const LOCALES: Locale[] = ["uz", "ru"];

const absolute = (path: string) => new URL(path, siteConfig.url).toString();

// Every page exists in both locales; `path` is the uz path ("/" or "/privacy/").
function entries(
  path: string,
  priority: number,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  lastModified?: string,
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    LOCALES.map((locale) => [locale, absolute(localeHref(locale, path))]),
  );
  return LOCALES.map((locale) => ({
    url: languages[locale],
    changeFrequency,
    ...(lastModified ? { lastModified } : {}),
    // The ru copy sits a step below its uz original.
    priority: locale === "uz" ? priority : Math.round(priority * 9) / 10,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const legalPaths = Object.values(siteConfig.legal).filter((href) =>
    href.startsWith("/"),
  );
  return [
    ...entries("/", 1, "monthly"),
    ...entries(siteConfig.pages.calculator, 0.8, "yearly"),
    ...entries(siteConfig.pages.teachers, 0.8, "monthly"),
    ...entries(siteConfig.pages.admission, 0.8, "yearly"),
    ...entries(siteConfig.pages.blog, 0.7, "daily"),
    ...entries(siteConfig.pages.install, 0.6, "monthly"),
    ...pairedSlugs("uz")
      .map((slug) => {
        const updated = [getPost("uz", slug), getPost("ru", slug)]
          .map((p) => p?.updated ?? "")
          .sort()
          .at(-1);
        return entries(
          `${siteConfig.pages.blog}${slug}/`,
          0.6,
          "monthly",
          updated,
        );
      })
      .flat(),
    ...legalPaths.flatMap((path) => entries(path, 0.2, "yearly")),
  ];
}
