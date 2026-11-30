import { Legal } from "@/components/Legal";
import { meta } from "@/lib/meta";

export const metadata = meta("Terms of Use", "Terms governing use of the Metro Multi Speciality Hospital website.", "/terms");

export default function Page() {
  return (
    <Legal title="Terms of Use" intro="Terms governing use of this website.">
      <p><strong>Draft for legal review.</strong> Obtain legal review before publication.</p>
      <h2>Permitted use</h2>
      <p>This website may be used for personal, non-commercial information purposes.</p>
      <h2>Intellectual property</h2>
      <p>Content, logos and design are the property of Metro Multi Speciality Hospital or its licensors and may not be reproduced without permission.</p>
      <h2>Accuracy and updates</h2>
      <p>We aim to keep information accurate, but doctor availability, timings, services and facilities can change. Please confirm with the hospital before visiting.</p>
      <h2>External links</h2>
      <p>We are not responsible for the content of third-party websites.</p>
      <h2>Enquiry form and emergencies</h2>
      <p>The enquiry form is for general enquiries and appointment-related requests only and is not monitored as an emergency service.</p>
    </Legal>
  );
}
