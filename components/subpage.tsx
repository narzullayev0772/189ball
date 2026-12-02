import type { ReactNode } from "react";

import { siteConfig } from "@/config/site";
import { dictionaries, type Locale, localePath } from "@/locales";

import Footer from "./sections/footer";

// Plain frame for pages besides home: logo back to home, content, the site footer.
export function Subpage({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <main className="bg-background text-foreground min-h-screen w-full">
      <header className="px-4 py-6">
        <div className="max-w-container mx-auto">
          <a
            href={localePath[locale]}
            className="font-display text-xl font-bold tracking-tight"
          >
            {siteConfig.name}
          </a>
        </div>
      </header>
      {children}
      <Footer t={dictionaries[locale]} locale={locale} />
    </main>
  );
}
