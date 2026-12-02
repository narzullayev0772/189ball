// The only place with external URLs.
// An empty store URL renders that button disabled with the "coming soon" label;
// an empty legal URL hides that footer link.
export const siteConfig = {
  name: "189",
  url: "https://189ball.uz",
  appStoreUrl: "",
  googlePlayUrl: "",
  telegramUrl: "https://t.me/offical189bot",
  // Public contact, also the Google Play listing's contact email.
  contactEmail: "alishernarzullayev7777@gmail.com",
  // Site pages besides home and legal (uz path; ru gets the /ru prefix).
  pages: {
    calculator: "/ball-hisoblash/",
    blog: "/blog/",
  },
  // A path starting with "/" is a page of this site and gets the locale prefix (/ru/...).
  legal: {
    terms: "",
    privacy: "/privacy/",
    deleteAccount: "/delete-account/",
    contestRules: "",
    paymentTerms: "",
  },
};

export type LegalKey = keyof typeof siteConfig.legal;
