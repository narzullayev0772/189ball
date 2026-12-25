import { siteConfig } from "@/config/site";
import { type Locale, localeHref, localePath } from "@/locales";

// schema.org breadcrumb for a page right under home. `path` is the uz path.
export function breadcrumbList(locale: Locale, name: string, path: string) {
  const absolute = (href: string) => new URL(href, siteConfig.url).toString();
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: siteConfig.name,
        item: absolute(localePath[locale]),
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: absolute(localeHref(locale, path)),
      },
    ],
  };
}
