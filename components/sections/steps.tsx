import type { Dictionary } from "@/locales";

import { Section } from "../ui/section";

export default function Steps({ t }: { t: Dictionary["steps"] }) {
  return (
    <Section>
      <div className="max-w-container mx-auto flex flex-col gap-10 sm:gap-16">
        <h2 className="font-display text-2xl leading-tight font-bold tracking-tight sm:text-4xl sm:leading-tight">
          {t.title}
        </h2>
        <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, index) => (
            <li key={item.title} className="flex flex-col gap-3 border-t py-6">
              <span className="font-display text-brand text-3xl font-bold">
                {index + 1}
              </span>
              <h3 className="text-lg leading-snug font-semibold">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-pretty">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
