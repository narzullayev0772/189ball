import { AdmissionPage } from "@/components/admission-page";
import { buildAdmissionMetadata } from "@/lib/metadata";

export const metadata = buildAdmissionMetadata("ru");

export default function Page() {
  return <AdmissionPage locale="ru" />;
}
