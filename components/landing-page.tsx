import { dictionaries, type Locale } from "@/locales";

import { JsonLd } from "./json-ld";
import Contests from "./sections/contests";
import CTA from "./sections/cta";
import FAQ from "./sections/faq";
import Features from "./sections/features";
import Footer from "./sections/footer";
import Formula from "./sections/formula";
import Hero from "./sections/hero";
import Navbar from "./sections/navbar";
import Steps from "./sections/steps";
import { LayoutLines } from "./ui/layout-lines";

export function LandingPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <main className="bg-background text-foreground min-h-screen w-full">
      <JsonLd locale={locale} />
      <LayoutLines />
      <Navbar t={t.nav} locale={locale} />
      <Hero t={t} locale={locale} />
      <Formula t={t.formula} linkText={t.calculator.link} locale={locale} />
      <Features t={t.features} />
      <Contests t={t} />
      <Steps t={t.steps} />
      <FAQ t={t.faq} />
      <CTA t={t} />
      <Footer t={t} locale={locale} />
    </main>
  );
}
