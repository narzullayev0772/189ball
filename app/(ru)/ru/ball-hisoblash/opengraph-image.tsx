import { OG_SIZE, renderOgImage } from "@/lib/og-image";
import { dictionaries } from "@/locales";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = dictionaries.ru.calculator.title;

export default function Image() {
  return renderOgImage("ru", {
    title: dictionaries.ru.calculator.title,
    description: dictionaries.ru.calculator.meta.description,
  });
}
