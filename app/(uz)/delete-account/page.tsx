import { LegalPage } from "@/components/legal-page";
import { buildLegalMetadata } from "@/lib/metadata";

export const metadata = buildLegalMetadata("uz", "deleteAccount");

export default function Page() {
  return <LegalPage locale="uz" page="deleteAccount" />;
}
