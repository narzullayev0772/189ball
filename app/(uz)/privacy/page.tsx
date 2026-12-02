import { LegalPage } from "@/components/legal-page";
import { buildLegalMetadata } from "@/lib/metadata";

export const metadata = buildLegalMetadata("uz", "privacy");

export default function Page() {
  return <LegalPage locale="uz" page="privacy" />;
}
