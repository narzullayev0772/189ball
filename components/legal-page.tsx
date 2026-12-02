import type { Locale } from "@/locales";
import { legal } from "@/locales/legal";

import { Subpage } from "./subpage";

export type LegalPageKey = keyof (typeof legal)["uz"];

export function LegalPage({
  locale,
  page,
}: {
  locale: Locale;
  page: LegalPageKey;
}) {
  const doc = legal[locale][page];
  return (
    <Subpage locale={locale}>
      <article className="mx-auto max-w-2xl px-4 py-12">
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {doc.title}
        </h1>
        <p className="text-muted-foreground mt-2 text-sm">{doc.updated}</p>
        <p className="mt-8">{doc.intro}</p>
        {doc.sections.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="font-display text-xl font-semibold">
              {section.title}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="text-muted-foreground mt-3 leading-relaxed">
                {p}
              </p>
            ))}
          </section>
        ))}
      </article>
    </Subpage>
  );
}
