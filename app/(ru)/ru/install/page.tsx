import { InstallPage } from "@/components/install/install-page";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import { dictionaries } from "@/locales";

export const metadata = buildPageMetadata(
  "ru",
  siteConfig.pages.install,
  dictionaries.ru.install.meta,
);

export default function Page() {
  return <InstallPage locale="ru" />;
}
