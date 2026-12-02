import { type LegalKey, siteConfig } from "@/config/site";
import { type Dictionary, type Locale, localeHref } from "@/locales";

import { Footer, FooterBottom } from "../ui/footer";

const LEGAL_KEYS = Object.keys(siteConfig.legal) as LegalKey[];

export default function FooterSection({
  t,
  locale,
}: {
  t: Dictionary;
  locale: Locale;
}) {
  // A legal page that has no URL yet is left out rather than linked to nowhere.
  const legalLinks = LEGAL_KEYS.filter((key) => siteConfig.legal[key]);

  return (
    <footer className="bg-background w-full px-4">
      <div className="max-w-container mx-auto">
        <Footer>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-2">
              <span className="font-display text-xl font-bold tracking-tight">
                {siteConfig.name}
              </span>
              <p className="text-muted-foreground text-sm">
                {t.footer.tagline}
              </p>
            </div>
            <a
              href={siteConfig.telegramUrl}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              {t.store.telegram}
            </a>
          </div>
          <FooterBottom>
            <div>{t.footer.copyright}</div>
            {legalLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-4">
                {legalLinks.map((key) => (
                  <a key={key} href={localeHref(locale, siteConfig.legal[key])}>
                    {t.footer.legal[key]}
                  </a>
                ))}
              </div>
            )}
          </FooterBottom>
        </Footer>
      </div>
    </footer>
  );
}
