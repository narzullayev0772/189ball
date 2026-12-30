import { TeachersPage } from "@/components/teachers-page";
import { buildTeachersMetadata } from "@/lib/metadata";

export const metadata = buildTeachersMetadata("ru");

export default function Page() {
  return <TeachersPage locale="ru" />;
}
