import type { Metadata } from "next";

import type { LegalPageKey } from "@/components/legal-page";
import { siteConfig } from "@/config/site";
import type { Post } from "@/lib/blog/posts";
import { dictionaries, type Locale, localeHref, localePath } from "@/locales";
import { legal } from "@/locales/legal";
import { teachers } from "@/locales/teachers";

const OG_LOCALE: Record<Locale, string> = { uz: "uz_UZ", ru: "ru_RU" };

// The mobile app's launcher icon (mobile/assets/launcher/icon.png), shared by every page.
const ICONS: Metadata["icons"] = {
  icon: [
    { url: "/favicon.ico", sizes: "48x48" },
    { url: "/icon.png", type: "image/png", sizes: "512x512" },
  ],
  apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
};

export function buildMetadata(locale: Locale): Metadata {
  const { title, description } = dictionaries[locale].meta;
  return {
    title,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: localePath[locale],
      // x-default: visitors whose language is neither uz nor ru land on the uz page.
      languages: { ...localePath, "x-default": localePath.uz },
    },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      url: localePath[locale],
      title,
      description,
      siteName: siteConfig.name,
    },
    twitter: { card: "summary_large_image", title, description },
    icons: ICONS,
  };
}

// Any page besides home: own title/description/canonical, same alternates scheme as the home page.
// `path` is the uz path ("/privacy/"); the ru one gets the /ru prefix.
export function buildPageMetadata(
  locale: Locale,
  path: string,
  { title, description }: { title: string; description: string },
  // Blog posts: article type, dates and their own og.png instead of the inherited card.
  article?: { image: string; publishedTime: string; modifiedTime: string },
): Metadata {
  const languages = {
    uz: localeHref("uz", path),
    ru: localeHref("ru", path),
  };
  const fullTitle = `${title} — ${siteConfig.name}`;
  return {
    title: fullTitle,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: languages[locale],
      languages: { ...languages, "x-default": languages.uz },
    },
    openGraph: {
      ...(article
        ? {
            type: "article",
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
            images: [{ url: article.image, width: 1200, height: 630 }],
          }
        : { type: "website" }),
      locale: OG_LOCALE[locale],
      url: languages[locale],
      title: fullTitle,
      description,
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(article ? { images: [article.image] } : {}),
    },
    icons: ICONS,
  };
}

export function buildLegalMetadata(
  locale: Locale,
  page: LegalPageKey,
): Metadata {
  return buildPageMetadata(locale, siteConfig.legal[page], legal[locale][page]);
}

export function buildCalculatorMetadata(locale: Locale): Metadata {
  return buildPageMetadata(
    locale,
    siteConfig.pages.calculator,
    dictionaries[locale].calculator.meta,
  );
}

export function buildAdmissionMetadata(locale: Locale): Metadata {
  return buildPageMetadata(
    locale,
    siteConfig.pages.admission,
    dictionaries[locale].admission.meta,
  );
}

export function buildTeachersMetadata(locale: Locale): Metadata {
  return buildPageMetadata(
    locale,
    siteConfig.pages.teachers,
    teachers[locale].meta,
  );
}

export function buildBlogMetadata(locale: Locale): Metadata {
  return buildPageMetadata(
    locale,
    siteConfig.pages.blog,
    dictionaries[locale].blog.meta,
  );
}

export function buildPostMetadata(post: Post): Metadata {
  const path = `${siteConfig.pages.blog}${post.slug}/`;
  return buildPageMetadata(post.locale, path, post, {
    image: `${localeHref(post.locale, path)}og.png`,
    publishedTime: post.date,
    modifiedTime: post.updated,
  });
}
