import { TeachersPage } from "@/components/teachers-page";
import { buildTeachersMetadata } from "@/lib/metadata";

export const metadata = buildTeachersMetadata("uz");

export default function Page() {
  return <TeachersPage locale="uz" />;
}
