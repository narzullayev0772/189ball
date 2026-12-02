import { LegalPage } from "@/components/legal-page";
import { buildLegalMetadata } from "@/lib/metadata";

export const metadata = buildLegalMetadata("ru", "privacy");

export default function Page() {
  return <LegalPage locale="ru" page="privacy" />;
}
