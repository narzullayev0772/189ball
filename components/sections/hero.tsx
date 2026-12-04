import { siteConfig } from "@/config/site";
import { type Dictionary, type Locale, localeHref } from "@/locales";

import { HomeScreen } from "../phone/home-screen";
import { PhoneFrame } from "../phone/phone-frame";
import { ResultScreen } from "../phone/result-screen";
import { StoreButtons } from "../store-buttons";
import { Section } from "../ui/section";

const STORES_LIVE = Boolean(siteConfig.appStoreUrl || siteConfig.googlePlayUrl);

export default function Hero({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <Section className="overflow-hidden pt-20 sm:pt-28 md:pt-32">
      <div className="max-w-container mx-auto grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        <div className="animate-appear flex flex-col items-start gap-6">
          <p className="text-brand text-sm font-semibold tracking-wide uppercase">
            {t.hero.eyebrow}
          </p>
          <h1 className="font-display text-[2rem] leading-[1.15] font-bold tracking-tight text-balance sm:text-5xl sm:leading-[1.1] lg:text-[3.5rem]">
            {t.hero.title}
          </h1>
          <p className="text-muted-foreground max-w-[34rem] text-lg text-pretty">
            {t.hero.description}
          </p>
          <StoreButtons t={t.store} className="mt-2" />
          {!STORES_LIVE && (
            <p className="text-muted-foreground max-w-[30rem] text-sm">
              {t.hero.comingSoon}{" "}
              <a
                href={localeHref(locale, siteConfig.pages.install)}
                className="text-brand font-semibold whitespace-nowrap hover:underline"
              >
                {t.install.heroLink}
              </a>
            </p>
          )}
        </div>

        <div className="relative mx-auto h-[590px] w-[270px] sm:w-[440px]">
          <PhoneFrame className="absolute top-8 right-0 hidden rotate-3 sm:block">
            <ResultScreen t={t.phone} />
          </PhoneFrame>
          <PhoneFrame className="absolute top-0 left-0 z-10 sm:-rotate-2">
            <HomeScreen t={t.phone} />
          </PhoneFrame>
        </div>
      </div>
    </Section>
  );
}
