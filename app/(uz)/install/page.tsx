import { InstallPage } from "@/components/install/install-page";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import { dictionaries } from "@/locales";

export const metadata = buildPageMetadata(
  "uz",
  siteConfig.pages.install,
  dictionaries.uz.install.meta,
);

export default function Page() {
  return <InstallPage locale="uz" />;
}
