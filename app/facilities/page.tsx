import { IMG } from "@/lib/images";
import { Ambulance, BedDouble, Dumbbell, HeartPulse, Microscope, Pill, Siren } from "lucide-react";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { meta } from "@/lib/meta";
import { SITE } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";

export const metadata = meta(
  "Hospital Facilities | Metro Multi Speciality Hospital, Rahatani",
  "Read about patient accommodation, ICU, emergency, diagnostic and support facilities at Metro Multi Speciality Hospital.",
  "/facilities"
);

const items = [
  { i: BedDouble, t: "Inpatient accommodation", d: "Deluxe, private, semi-private and general ward accommodation. Please ask reception about the categories currently available, the admission process, billing basis and attendant arrangements.", g: "from-blue-600 to-navy-800", img: IMG.ward },
  { i: HeartPulse, t: "Intensive Care Unit", d: `A ${SITE.facts.icuBeds}-bed ICU with monitoring equipment. Capacity, critical-care coverage, visiting arrangements and family communication are explained by the critical-care team.`, g: "from-red-600 to-red-700" },
  { i: Siren, t: "Emergency & casualty", d: "Emergency assessment is available as per current hospital arrangements. See the Emergency page for warning signs. The website enquiry form is not for emergencies.", g: "from-navy-800 to-navy-950" },
  { i: Microscope, t: "Diagnostic support", d: "X-ray, ultrasonography, ECG, 2D Echo, treadmill test, pathology and blood investigations. Please confirm timings and preparation requirements.", g: "from-sky-400 to-blue-600", img: IMG.xray },
  { i: Pill, t: "Pharmacy", d: "Pharmacy services for prescribed medicines. Please confirm pharmacy timings with reception.", g: "from-blue-600 to-sky-400", img: IMG.medicines },
  { i: Ambulance, t: "Ambulance", d: "Ambulance support is listed by the hospital. Please confirm availability, service area and the dispatch process by contacting the hospital.", g: "from-red-600 to-navy-800" },
  { i: Dumbbell, t: "Physiotherapy & rehabilitation", d: "Rehabilitation to support mobility, strength and recovery, based on individual assessment and referral.", g: "from-navy-700 to-blue-500", img: IMG.care },
];

export default function Facilities() {
  return (
    <>
      <PageHero image={IMG.ward} eyebrow="Facilities" title="Hospital Facilities" intro="A clear view of the hospital environment and the services available during a visit or admission." crumbs={[{ name: "Facilities" }]} />
      <section className="container-x py-20">
        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((f) => (
            <Item key={f.t}>
              <div className="card card-hover h-full overflow-hidden">
                <div className={`relative grid h-44 place-items-center overflow-hidden bg-gradient-to-br ${f.g}`}>{"img" in f && f.img ? <Image src={f.img} alt="" fill sizes="400px" className="object-cover" /> : <f.i className="relative h-14 w-14 text-white" aria-hidden />}</div>
                <div className="p-7"><h2 className="text-xl">{f.t}</h2><p className="mt-2 leading-relaxed">{f.d}</p></div>
              </div>
            </Item>
          ))}
        </Stagger>
        <Reveal><p className="mt-10 rounded-2xl bg-mist p-5 text-sm">Facility details may change. Please contact the hospital to confirm current availability. <Link href="/contact" className="font-bold text-blue-600 underline">Contact us</Link></p></Reveal>
      </section>
    </>
  );
}
