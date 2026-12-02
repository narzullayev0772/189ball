import { ArrowRightIcon } from "lucide-react";

import { siteConfig } from "@/config/site";
import { type Dictionary, type Locale, localeHref } from "@/locales";

import { Section } from "../ui/section";

// Segment widths follow the points: 33 + 93 + 63 = 189.
const SEGMENTS = [
  { points: 33, className: "bg-brand/35" },
  { points: 93, className: "bg-brand" },
  { points: 63, className: "bg-brand/65" },
];

export default function Formula({
  t,
  linkText,
  locale,
}: {
  t: Dictionary["formula"];
  linkText: string;
  locale: Locale;
}) {
  return (
    <Section id="formula">
      <div className="max-w-container mx-auto grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div className="flex flex-col gap-5">
          <h2 className="font-display text-2xl leading-tight font-bold tracking-tight sm:text-4xl sm:leading-tight">
            {t.title}
          </h2>
          <p className="text-muted-foreground max-w-[28rem] text-lg text-pretty">
            {t.description}
          </p>
          <a
            href={localeHref(locale, siteConfig.pages.calculator)}
            className="text-brand inline-flex items-center gap-2 font-semibold hover:underline"
          >
            {linkText}
            <ArrowRightIcon className="size-4" />
          </a>
        </div>

        <div className="bg-card rounded-3xl border p-6 sm:p-10">
          <dl>
            {t.rows.map((row, index) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 border-b py-5 first:pt-0"
              >
                <dt>
                  <span className="block font-medium">{row.label}</span>
                  <span className="text-muted-foreground mt-1 block text-sm tabular-nums">
                    {row.detail}
                  </span>
                </dt>
                <dd className="font-display flex items-baseline gap-2 text-3xl font-semibold tabular-nums sm:text-4xl">
                  {index > 0 && (
                    <span className="text-muted-foreground text-xl">+</span>
                  )}
                  {row.value}
                </dd>
              </div>
            ))}
            <div className="flex items-end justify-between gap-4 pt-6">
              <dt>
                <span className="block font-medium">{t.total}</span>
                <span className="text-muted-foreground mt-1 block text-sm">
                  {t.totalDetail}
                </span>
              </dt>
              <dd className="font-display text-brand text-6xl leading-none font-bold tabular-nums sm:text-7xl">
                189
              </dd>
            </div>
          </dl>
          <div aria-hidden="true" className="mt-8 flex h-2 gap-1">
            {SEGMENTS.map((segment) => (
              <div
                key={segment.points}
                style={{ flexGrow: segment.points }}
                className={`${segment.className} basis-0 rounded-full`}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
