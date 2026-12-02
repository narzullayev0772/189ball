import { siteConfig } from "@/config/site";
import { dictionaries, type Locale, localePath } from "@/locales";

// schema.org data for search engines: who publishes the site, the site itself, and the FAQ section.
export function JsonLd({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const pageUrl = new URL(localePath[locale], siteConfig.url).toString();
  const organization = {
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.png`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: siteConfig.contactEmail,
      availableLanguage: ["uz", "ru"],
    },
    sameAs: [siteConfig.telegramUrl],
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.name,
        url: siteConfig.url,
        inLanguage: ["uz", "ru"],
        publisher: { "@id": organization["@id"] },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: pageUrl,
        inLanguage: locale,
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: the content is our own dictionary, escaped "<" below.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
