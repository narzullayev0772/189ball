import { OG_SIZE, renderOgImage } from "@/lib/og-image";
import { legal } from "@/locales/legal";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = legal.ru.deleteAccount.title;

export default function Image() {
  return renderOgImage("ru", {
    title: legal.ru.deleteAccount.title,
    description: legal.ru.deleteAccount.description,
  });
}
