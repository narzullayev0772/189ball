import { OG_SIZE, renderOgImage } from "@/lib/og-image";
import { legal } from "@/locales/legal";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = legal.ru.privacy.title;

export default function Image() {
  return renderOgImage("ru", {
    title: legal.ru.privacy.title,
    description: legal.ru.privacy.description,
  });
}
