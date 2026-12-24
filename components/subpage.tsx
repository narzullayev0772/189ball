import type { ReactNode } from "react";

import { siteConfig } from "@/config/site";
import { dictionaries, type Locale, localeHref, localePath } from "@/locales";

import Footer from "./sections/footer";

// Plain frame for pages besides home: logo back to home, calculator and blog links, content, the site footer.
export function Subpage({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const { nav } = dictionaries[locale];
  return (
    <main className="bg-background text-foreground min-h-screen w-full">
      <header className="px-4 py-6">
        <div className="max-w-container mx-auto flex items-center justify-between gap-6">
          <a
            href={localePath[locale]}
            className="font-display text-xl font-bold tracking-tight"
          >
            {siteConfig.name}
          </a>
          <nav className="text-muted-foreground flex items-center gap-5 text-sm">
            <a
              href={localeHref(locale, siteConfig.pages.calculator)}
              className="hover:text-foreground"
            >
              {nav.calculator}
            </a>
            <a
              href={localeHref(locale, siteConfig.pages.blog)}
              className="hover:text-foreground"
            >
              {nav.blog}
            </a>
          </nav>
        </div>
      </header>
      {children}
      <Footer t={dictionaries[locale]} locale={locale} />
    </main>
  );
}
