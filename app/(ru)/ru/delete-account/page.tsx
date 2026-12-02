import { LegalPage } from "@/components/legal-page";
import { buildLegalMetadata } from "@/lib/metadata";

export const metadata = buildLegalMetadata("ru", "deleteAccount");

export default function Page() {
  return <LegalPage locale="ru" page="deleteAccount" />;
}
