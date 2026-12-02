import {
  EyeIcon,
  FileCheck2Icon,
  InfinityIcon,
  SaveIcon,
  UserRoundIcon,
  ZapIcon,
} from "lucide-react";

import type { Dictionary } from "@/locales";

import { Item, ItemDescription, ItemIcon, ItemTitle } from "../ui/item";
import { Section } from "../ui/section";

// Same order as `features.items` in the dictionaries.
const ICONS = [
  FileCheck2Icon,
  EyeIcon,
  InfinityIcon,
  ZapIcon,
  SaveIcon,
  UserRoundIcon,
];

export default function Features({ t }: { t: Dictionary["features"] }) {
  return (
    <Section id="features">
      <div className="max-w-container mx-auto flex flex-col gap-10 sm:gap-16">
        <h2 className="font-display max-w-[40rem] text-2xl leading-tight font-bold tracking-tight sm:text-4xl sm:leading-tight">
          {t.title}
        </h2>
        <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, index) => {
            const Icon = ICONS[index];
            return (
              <Item key={item.title} className="border-t px-0 py-6">
                <ItemIcon className="text-brand">
                  <Icon className="size-6 stroke-[1.5]" />
                </ItemIcon>
                <ItemTitle className="text-base leading-snug sm:text-lg">
                  {item.title}
                </ItemTitle>
                <ItemDescription className="max-w-none text-base text-pretty">
                  {item.description}
                </ItemDescription>
              </Item>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
