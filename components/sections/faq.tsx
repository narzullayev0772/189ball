import type { Dictionary } from "@/locales";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { Section } from "../ui/section";

export default function FAQ({ t }: { t: Dictionary["faq"] }) {
  return (
    <Section id="faq">
      <div className="max-w-container mx-auto grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className="font-display text-2xl leading-tight font-bold tracking-tight sm:text-4xl sm:leading-tight">
          {t.title}
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {t.items.map((item) => (
            <AccordionItem key={item.question} value={item.question}>
              <AccordionTrigger className="text-base sm:text-lg">
                {item.question}
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground mb-4 max-w-[40rem] text-base text-pretty">
                  {item.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
