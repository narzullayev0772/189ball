// The only place with external URLs.
// An empty store URL renders that button disabled with the "coming soon" label;
// an empty legal URL hides that footer link.
export const siteConfig = {
  name: "189",
  url: "https://189ball.uz",
  appStoreUrl: "",
  googlePlayUrl: "",
  telegramUrl: "https://t.me/offical189bot",
  // Direct APK download for /install/. Empty → the APK button renders disabled ("coming soon").
  // GitHub "latest release" link: publish a newer release with the same asset name and this URL follows it.
  apkUrl:
    "https://github.com/narzullayev0772/189ball/releases/latest/download/ball189-arm64-v8a.apk",
  // Google Group the Play closed-testing track is shared with (anyone can join) and the Play opt-in page.
  // Used by /install/ only while googlePlayUrl is empty (before the public release).
  betaGroupUrl: "https://groups.google.com/g/ball189-beta",
  betaOptInUrl: "https://play.google.com/apps/testing/uz.ball189.ball189",
  // Where the passing scores come from (scripts/content/passing-scores.mjs).
  passingScoresSource: "https://data.egov.uz/data/611122b5db32b99538e08274",
  // Where a teacher buys a package (/ustoz/): a t.me address, the page adds the message text; and the phone.
  teacherSalesUrl: "https://t.me/alisher_nv",
  teacherSalesPhone: "+998900850772",
  // Public contact, also the Google Play listing's contact email.
  contactEmail: "alishernarzullayev7777@gmail.com",
  // Site pages besides home and legal (uz path; ru gets the /ru prefix).
  pages: {
    calculator: "/ball-hisoblash/",
    admission: "/ballim-bilan-qayerga-kiraman/",
    blog: "/blog/",
    install: "/install/",
    teachers: "/ustoz/",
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
