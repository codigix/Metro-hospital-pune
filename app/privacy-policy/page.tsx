import { Legal } from "@/components/Legal";
import { meta } from "@/lib/meta";

export const metadata = meta("Privacy Policy", "How Metro Multi Speciality Hospital handles personal information submitted through this website.", "/privacy-policy");

export default function Page() {
  return (
    <Legal title="Privacy Policy" intro="How personal information submitted through this website is handled.">
      <p><strong>Draft for legal review.</strong> This policy must be reviewed by a qualified legal adviser and aligned with the hospital&apos;s actual data practices and applicable Indian privacy and data-protection law before the website is published.</p>
      <h2>Information we collect</h2>
      <p>If you use the enquiry form, we collect the name, mobile number, optional email address, department of interest, preferred date and message that you choose to provide. Please do not include detailed medical history or reports in the form.</p>
      <h2>Why we collect it</h2>
      <p>To respond to general enquiries and appointment-related requests.</p>
      <h2>Who can access it, retention and sharing</h2>
      <p>Details of who can access submissions, how long they are retained, and whether any service providers process them will be stated here once the hospital confirms its arrangements.</p>
      <h2>Your choices</h2>
      <p>You may contact the hospital to ask about, correct or request deletion of information you have submitted.</p>
      <h2>Security</h2>
      <p>Reasonable safeguards are applied to information submitted through this website. The security measures in use will be described here once finalised.</p>
    </Legal>
  );
}
