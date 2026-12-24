import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";

import { siteConfig } from "@/config/site";
import { dictionaries, type Locale, localeHref } from "@/locales";

import { StoreButtons } from "../store-buttons";
import { Button } from "../ui/button";

// Until a store listing is public, the install guide is the only way to get the app.
const STORES_LIVE = Boolean(siteConfig.appStoreUrl || siteConfig.googlePlayUrl);

// The only components a post may use (lib/blog/mdx.tsx enforces the list).
export function postComponents(locale: Locale): MDXComponents {
  const t = dictionaries[locale];
  return {
    Lead: ({ children }: { children?: ReactNode }) => (
      <div className="text-foreground text-xl leading-relaxed text-pretty [&>p]:mt-0">
        {children}
      </div>
    ),
    AppCta: () => (
      <aside className="bg-card my-10 flex flex-col items-start gap-6 rounded-3xl border p-6 sm:p-8">
        <p className="font-display text-foreground text-xl font-bold tracking-tight text-balance">
          {t.blog.ctaTitle}
        </p>
        {STORES_LIVE ? (
          <StoreButtons t={t.store} />
        ) : (
          <Button asChild size="lg">
            <a href={localeHref(locale, siteConfig.pages.install)}>
              {t.blog.ctaInstall}
            </a>
          </Button>
        )}
        <a
          href={localeHref(locale, siteConfig.pages.calculator)}
          className="text-brand font-semibold hover:underline"
        >
          {t.blog.ctaCalculator} →
        </a>
      </aside>
    ),
    // External links open the source in a new tab; internal ones stay.
    a: ({ href = "", children }) =>
      href.startsWith("http") ? (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      ) : (
        <a href={href}>{children}</a>
      ),
  };
}
