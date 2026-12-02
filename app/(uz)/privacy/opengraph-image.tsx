import { OG_SIZE, renderOgImage } from "@/lib/og-image";
import { legal } from "@/locales/legal";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = legal.uz.privacy.title;

export default function Image() {
  return renderOgImage("uz", {
    title: legal.uz.privacy.title,
    description: legal.uz.privacy.description,
  });
}
