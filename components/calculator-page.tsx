import { siteConfig } from "@/config/site";
import { dictionaries, type Locale, localeHref, localePath } from "@/locales";

import { BallCalculator } from "./calculator/ball-calculator";
import { StoreButtons } from "./store-buttons";
import { Subpage } from "./subpage";

// /ball-hisoblash/: the DTM score calculator, plus the rule in text so the page is worth indexing.
export function CalculatorPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = t.calculator;
  const pageUrl = new URL(
    localeHref(locale, siteConfig.pages.calculator),
    siteConfig.url,
  ).toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}#app`,
        name: c.title,
        description: c.meta.description,
        url: pageUrl,
        inLanguage: locale,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "UZS" },
        publisher: { "@id": `${siteConfig.url}/#organization` },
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
            name: c.breadcrumb,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: pageUrl,
        inLanguage: locale,
        mainEntity: c.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <Subpage locale={locale}>
      <script
        type="application/ld+json"
        // Our own dictionary content; "<" escaped so it cannot close the tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="max-w-container mx-auto flex flex-col gap-16 px-4 py-12 sm:py-16">
        <div className="flex max-w-2xl flex-col gap-4">
          <h1 className="font-display text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
            {c.title}
          </h1>
          <p className="text-muted-foreground text-lg text-pretty">
            {c.description}
          </p>
        </div>

        <BallCalculator
          t={c}
          admission={{
            text: t.admission.link,
            href: localeHref(locale, siteConfig.pages.admission),
          }}
        />

        <section className="flex max-w-2xl flex-col gap-4">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {c.howTitle}
          </h2>
          {c.how.map((p) => (
            <p key={p} className="text-muted-foreground leading-relaxed">
              {p}
            </p>
          ))}
        </section>

        <section className="flex max-w-2xl flex-col gap-6">
          {c.faq.map((item) => (
            <div key={item.question}>
              <h2 className="font-display text-xl font-semibold">
                {item.question}
              </h2>
              <p className="text-muted-foreground mt-2 leading-relaxed">
                {item.answer}
              </p>
            </div>
          ))}
        </section>

        <section className="bg-card flex flex-col items-start gap-8 rounded-3xl border p-8 sm:p-14">
          <h2 className="font-display max-w-[36rem] text-2xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
            {c.ctaTitle}
          </h2>
          <StoreButtons t={t.store} />
        </section>
      </div>
    </Subpage>
  );
}
