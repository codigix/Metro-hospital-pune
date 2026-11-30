import { Legal } from "@/components/Legal";
import { DISCLAIMER, LEGAL } from "@/lib/content";
import { meta } from "@/lib/meta";

export const metadata = meta(LEGAL.disclaimerH, DISCLAIMER.slice(0, 160), "/medical-disclaimer");

export default function Page() {
  return <Legal title={LEGAL.disclaimerH}><p>{DISCLAIMER}</p></Legal>;
}
