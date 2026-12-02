import type { Dictionary } from "@/locales";

import { StoreButtons } from "../store-buttons";
import { Section } from "../ui/section";

export default function CTA({ t }: { t: Dictionary }) {
  return (
    <Section>
      <div className="max-w-container bg-card mx-auto flex flex-col items-start gap-8 rounded-3xl border p-8 sm:p-14">
        <h2 className="font-display max-w-[36rem] text-2xl leading-tight font-bold tracking-tight text-balance sm:text-4xl sm:leading-tight">
          {t.cta.title}
        </h2>
        <StoreButtons t={t.store} />
      </div>
    </Section>
  );
}
