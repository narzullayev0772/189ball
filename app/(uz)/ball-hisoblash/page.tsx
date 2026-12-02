import { CalculatorPage } from "@/components/calculator-page";
import { buildCalculatorMetadata } from "@/lib/metadata";

export const metadata = buildCalculatorMetadata("uz");

export default function Page() {
  return <CalculatorPage locale="uz" />;
}
