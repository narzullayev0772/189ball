import { AdmissionPage } from "@/components/admission-page";
import { buildAdmissionMetadata } from "@/lib/metadata";

export const metadata = buildAdmissionMetadata("uz");

export default function Page() {
  return <AdmissionPage locale="uz" />;
}
