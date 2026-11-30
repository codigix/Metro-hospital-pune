import { Legal } from "@/components/Legal";
import { LEGAL } from "@/lib/content";
import { meta } from "@/lib/meta";

export const metadata = meta("Privacy Policy", LEGAL.privacy.slice(0, 160), "/privacy-policy");

export default function Page() {
  return <Legal title="Privacy Policy"><h2>{LEGAL.privacyH}</h2><p>{LEGAL.privacy}</p></Legal>;
}
