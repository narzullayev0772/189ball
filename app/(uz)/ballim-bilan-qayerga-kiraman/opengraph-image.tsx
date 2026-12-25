import { OG_SIZE, renderOgImage } from "@/lib/og-image";
import { dictionaries } from "@/locales";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = dictionaries.uz.admission.title;

export default function Image() {
  return renderOgImage("uz", {
    title: dictionaries.uz.admission.title,
    description: dictionaries.uz.admission.meta.description,
  });
}
