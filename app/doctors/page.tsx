import { IMG } from "@/lib/images";
import { DoctorsExplorer } from "@/components/Explorers";
import { PageHero } from "@/components/PageHero";
import { DOCTORS } from "@/lib/doctors";
import { meta } from "@/lib/meta";

export const metadata = meta(
  "Our Doctors | Metro Multi Speciality Hospital, Rahatani",
  "View the hospital's medical specialists, qualifications, departments and consultation information.",
  "/doctors"
);

export default function Doctors() {
  return (
    <>
      <PageHero
        image={IMG.doctor}
        eyebrow="Our doctors"
        title="Our Doctors"
        intro="Clinicians associated with the hospital's medical and surgical departments. Consultation days and timings can change, so please confirm with reception before visiting."
        crumbs={[{ name: "Doctors" }]}
      />
      <section className="container-x py-16">
        <DoctorsExplorer doctors={DOCTORS} />
        <p className="mt-12 rounded-2xl bg-mist p-5 text-sm">Doctor profiles are provided for general information. Registration details and consultation schedules are published after verification and may be updated when a doctor&apos;s association or availability changes.</p>
      </section>
    </>
  );
}
