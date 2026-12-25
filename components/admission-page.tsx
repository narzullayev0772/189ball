import { readFileSync } from "node:fs";
import { join } from "node:path";

import { siteConfig } from "@/config/site";
import { breadcrumbList } from "@/lib/breadcrumb";
import {
  PASSING_SCORES_URL,
  type PassingScores,
  reachesContract,
  reachesGrant,
} from "@/lib/passing-scores";
import { dictionaries, type Locale, localeHref } from "@/locales";

import { ScoreSearch } from "./admission/score-search";
import { StoreButtons } from "./store-buttons";
import { Subpage } from "./subpage";

const BANDS = [60, 80, 100, 120, 140, 160, 180];

const load = (): PassingScores =>
  JSON.parse(
    readFileSync(join(process.cwd(), "public", PASSING_SCORES_URL), "utf8"),
  );

// Lowest passing score of a list of programmes; 0 means "no such places" and is left out.
const lowest = (scores: number[]) => {
  const open = scores.filter((s) => s > 0);
  return open.length ? Math.min(...open) : "—";
};

// /ballim-bilan-qayerga-kiraman/: search by score, plus the same data as text and tables so it can be indexed.
export function AdmissionPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const a = t.admission;
  const { universities, rows } = load();
  const pageUrl = new URL(
    localeHref(locale, siteConfig.pages.admission),
    siteConfig.url,
  ).toString();

  const bands = BANDS.map((score) => ({
    score,
    contract: rows.filter((r) => reachesContract(r, score)).length,
    grant: rows.filter((r) => reachesGrant(r, score)).length,
  }));
  const table = universities
    .map((name, i) => {
      const own = rows.filter((r) => r[0] === i);
      return {
        name,
        contract: lowest(own.map((r) => r[7])),
        grant: lowest(own.map((r) => r[6])),
      };
    })
    .sort((x, y) => x.name.localeCompare(y.name, "uz"));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}#app`,
        name: a.title,
        description: a.meta.description,
        url: pageUrl,
        inLanguage: locale,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "UZS" },
        publisher: { "@id": `${siteConfig.url}/#organization` },
      },
      breadcrumbList(locale, a.breadcrumb, siteConfig.pages.admission),
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: pageUrl,
        inLanguage: locale,
        mainEntity: a.faq.map((item) => ({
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
          <h1 className="font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">
            {a.title}
          </h1>
          <p className="text-muted-foreground text-lg text-pretty">
            {a.description}
          </p>
          <a
            href={localeHref(locale, siteConfig.pages.calculator)}
            className="text-brand self-start font-semibold hover:underline"
          >
            {a.calculatorLink}
          </a>
        </div>

        <ScoreSearch t={a} />

        <section className="flex max-w-2xl flex-col gap-4">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {a.bandsTitle}
          </h2>
          <p className="text-muted-foreground leading-relaxed">{a.bandsText}</p>
          <table className="w-full text-left tabular-nums">
            <thead className="text-muted-foreground text-sm">
              <tr>
                <th className="py-2 pr-4 font-medium">{a.bandScore}</th>
                <th className="py-2 pr-4 text-right font-medium">
                  {a.contract}
                </th>
                <th className="py-2 text-right font-medium">{a.grant}</th>
              </tr>
            </thead>
            <tbody>
              {bands.map((b) => (
                <tr key={b.score} className="border-t">
                  <th scope="row" className="py-3 pr-4 font-semibold">
                    {b.score}
                  </th>
                  <td className="py-3 pr-4 text-right">{b.contract}</td>
                  <td className="py-3 text-right">{b.grant}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="flex max-w-2xl flex-col gap-6">
          {a.faq.map((item) => (
            <div key={item.question}>
              <h2 className="font-display text-xl font-semibold">
                {item.question}
              </h2>
              <p className="text-muted-foreground mt-2 leading-relaxed">
                {item.answer}
              </p>
            </div>
          ))}
          <p className="text-muted-foreground leading-relaxed">
            {a.readMore}{" "}
            {a.readMoreLinks.map((link, i) => (
              <span key={link.href}>
                {i > 0 && ", "}
                <a
                  href={localeHref(locale, link.href)}
                  className="hover:text-foreground underline"
                >
                  {link.text}
                </a>
              </span>
            ))}
            .
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-display max-w-2xl text-2xl font-bold tracking-tight text-balance">
            {a.tableTitle}
          </h2>
          <p className="text-muted-foreground max-w-2xl leading-relaxed">
            {a.tableText}
          </p>
          <table className="w-full text-left tabular-nums">
            <thead className="text-muted-foreground text-sm">
              <tr>
                <th className="py-2 pr-4 font-medium">{a.university}</th>
                <th className="py-2 pr-4 text-right font-medium">
                  {a.contract}
                </th>
                <th className="py-2 text-right font-medium">{a.grant}</th>
              </tr>
            </thead>
            <tbody>
              {table.map((u) => (
                <tr key={u.name} className="border-t">
                  <th scope="row" className="py-3 pr-4 font-normal text-pretty">
                    {u.name}
                  </th>
                  <td className="py-3 pr-4 text-right">{u.contract}</td>
                  <td className="py-3 text-right">{u.grant}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-muted-foreground text-sm">
            {a.source}{" "}
            <a
              href={siteConfig.passingScoresSource}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground underline"
            >
              data.egov.uz
            </a>
          </p>
        </section>

        <section className="bg-card flex flex-col items-start gap-8 rounded-3xl border p-8 sm:p-14">
          <h2 className="font-display max-w-[36rem] text-2xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
            {a.ctaTitle}
          </h2>
          <StoreButtons t={t.store} />
        </section>
      </div>
    </Subpage>
  );
}
