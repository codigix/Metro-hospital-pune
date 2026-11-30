import { Legal } from "@/components/Legal";
import { LEGAL } from "@/lib/content";
import { meta } from "@/lib/meta";

export const metadata = meta("Terms of Use", LEGAL.terms.slice(0, 160), "/terms");

export default function Page() {
  return <Legal title="Terms of Use"><h2>{LEGAL.termsH}</h2><p>{LEGAL.terms}</p></Legal>;
}
