import { OG_SIZE, renderOgImage } from "@/lib/og-image";
import { teachers } from "@/locales/teachers";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = teachers.ru.title;

export default function Image() {
  return renderOgImage("ru", {
    title: teachers.ru.title,
    description: teachers.ru.meta.description,
    eyebrow: teachers.ru.eyebrow,
  });
}
