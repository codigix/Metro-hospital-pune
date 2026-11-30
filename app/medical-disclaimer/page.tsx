import { Legal } from "@/components/Legal";
import { meta } from "@/lib/meta";

export const metadata = meta("Medical Disclaimer", "Important information about the educational nature of content on this website.", "/medical-disclaimer");

export default function Page() {
  return (
    <Legal title="Medical Disclaimer" intro="Please read this before using health information on this website.">
      <p>The information on this website is provided for general educational and informational purposes. It is not intended to replace consultation, examination, diagnosis or treatment by a qualified healthcare professional.</p>
      <p>Medical decisions should be made after considering an individual&apos;s symptoms, medical history, examination findings and appropriate investigations. Do not delay seeking medical care because of information read on this website.</p>
      <p><strong>In an emergency, seek urgent medical assistance.</strong> The enquiry form is not monitored as an emergency service.</p>
      <p>Descriptions of treatments and investigations do not promise cure, specific outcomes or recovery times. Outcomes vary between individuals.</p>
    </Legal>
  );
}
