import { OG_SIZE, renderOgImage } from "@/lib/og-image";
import { teachers } from "@/locales/teachers";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = teachers.uz.title;

export default function Image() {
  return renderOgImage("uz", {
    title: teachers.uz.title,
    description: teachers.uz.meta.description,
    eyebrow: teachers.uz.eyebrow,
  });
}
