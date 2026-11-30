import { IMG } from "@/lib/images";
import { Activity, Footprints, HeartPulse, ScanLine, TestTube2, Waves } from "lucide-react";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero, SectionHead } from "@/components/PageHero";
import { meta } from "@/lib/meta";

export const metadata = meta(
  "Diagnostic Services | X-ray, Ultrasound, ECG, 2D Echo, Pathology",
  "Information about X-ray, sonography, ECG, 2D Echo, treadmill test and pathology investigations at Metro Multi Speciality Hospital, Rahatani.",
  "/diagnostics"
);

const tests = [
  { i: ScanLine, t: "X-ray", d: "X-ray imaging uses a small amount of ionising radiation to create images of selected body structures. The clinician recommends it when relevant to the clinical question. Tell the healthcare team if you may be pregnant." },
  { i: Waves, t: "Ultrasonography / Sonography", d: "Ultrasound uses sound waves to produce images of internal structures. The type of scan and preparation depend on the body area and clinical indication." },
  { i: Activity, t: "ECG", d: "An electrocardiogram records the electrical activity of the heart. It may help assess rhythm and other cardiac findings, but results need clinical interpretation." },
  { i: HeartPulse, t: "2D Echocardiography", d: "An echocardiogram uses ultrasound to assess the heart's structure and function. A clinician decides whether it is indicated based on symptoms and assessment." },
  { i: Footprints, t: "Treadmill Test (TMT)", d: "An exercise stress test monitors selected cardiac parameters during controlled physical activity. It is not suitable for every patient and should be done only when clinically advised." },
  { i: TestTube2, t: "Pathology & blood investigations", d: "Laboratory tests can provide information about blood counts, glucose, kidney function, lipids and other parameters. Appropriate tests depend on symptoms and the clinical question." },
];

export default function Diagnostics() {
  return (
    <>
      <PageHero image={IMG.xray} eyebrow="Diagnostics" title="Diagnostic Services" intro="Diagnostic tests are selected by the treating clinician based on symptoms, examination findings and the clinical question being investigated." crumbs={[{ name: "Diagnostics" }]} />
      <section className="container-x py-20">
        <Reveal><SectionHead eyebrow="Investigations" title="Tests and imaging" intro="Please confirm which tests are performed on-site, their timings and any appointment or preparation requirements with the hospital." /></Reveal>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tests.map((t) => (
            <Item key={t.t}>
              <div className="card card-hover h-full p-7">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-navy-800 text-white"><t.i className="h-7 w-7" aria-hidden /></span>
                <h2 className="mt-5 text-xl">{t.t}</h2><p className="mt-2 leading-relaxed">{t.d}</p>
              </div>
            </Item>
          ))}
        </Stagger>
      </section>
    </>
  );
}
