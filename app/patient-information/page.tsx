import { IMG } from "@/lib/images";
import { BedDouble, CalendarCheck, ClipboardList, FileText, HeartHandshake, LogOut, Scale } from "lucide-react";
import Link from "next/link";
import { Item, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { meta } from "@/lib/meta";

export const metadata = meta(
  "Patient Information",
  "Find general information about appointments, admission, discharge, reports, patient rights and hospital processes.",
  "/patient-information"
);

const blocks = [
  { i: ClipboardList, t: "Before visiting", d: "Bring previous prescriptions, investigation reports, a list of current medicines, allergy information and relevant identification or insurance documents. Confirm any department-specific preparation with the hospital." },
  { i: CalendarCheck, t: "Consultation", d: "Confirm the doctor's availability and consultation timings before visiting. Reception can explain appointment procedures and waiting arrangements." },
  { i: BedDouble, t: "Admission", d: "Information on admission authorisation, estimated charges, deposit requirements, room categories, attendant policy, consent and required documents is provided by the admission desk." },
  { i: HeartHandshake, t: "During the stay", d: "Visiting hours, infection-prevention expectations, patient identification, communication with treating teams, food arrangements and how attendants can raise concerns are explained at admission." },
  { i: LogOut, t: "Discharge", d: "On discharge you receive the discharge summary, prescriptions, investigation reports, follow-up instructions and billing documents." },
  { i: Scale, t: "Rights & responsibilities", d: "The hospital's approved patient rights, consent, privacy, grievance and responsibilities information is available on request and consistent with applicable law and hospital procedures." },
];

export default function PatientInfo() {
  return (
    <>
      <PageHero image={IMG.consult} eyebrow="Patients & visitors" title="Patient Information" intro="What to expect, from your first visit through to discharge and follow-up." crumbs={[{ name: "Patient Information" }]} />
      <section className="container-x py-20">
        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blocks.map((b) => (
            <Item key={b.t}>
              <div className="card card-hover h-full p-7">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-mist text-blue-600"><b.i className="h-6 w-6" aria-hidden /></span>
                <h2 className="mt-5 text-xl">{b.t}</h2><p className="mt-2 leading-relaxed">{b.d}</p>
              </div>
            </Item>
          ))}
        </Stagger>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/insurance" className="btn btn-blue"><FileText className="h-4 w-4" aria-hidden /> Insurance &amp; cashless</Link>
          <Link href="/contact" className="btn btn-ghost">Contact the hospital</Link>
        </div>
      </section>
    </>
  );
}
