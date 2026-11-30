import { BedDouble, ClipboardCheck, FileCheck2, HeartHandshake, Lock, Scale, ShieldCheck, Stethoscope, FileSearch, Repeat } from "lucide-react";
import { Faq } from "@/components/Faq";
import { faqLd, JsonLd } from "@/components/JsonLd";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero, SectionHead } from "@/components/PageHero";
import { ABOUT_FAQ } from "@/lib/faqs";
import { meta } from "@/lib/meta";
import { SITE } from "@/lib/site";

export const metadata = meta(
  "About Metro Multi Speciality Hospital | Rahatani, Pimpri-Chinchwad",
  "Learn about Metro Multi Speciality Hospital, its medical departments, infrastructure and patient services in Rahatani, PCMC.",
  "/about"
);

const steps = [
  { i: HeartHandshake, t: "Understanding the patient's concern", d: "A clinical consultation generally begins with a discussion of symptoms, medical history, current medicines, previous investigations and relevant health concerns." },
  { i: Stethoscope, t: "Clinical assessment", d: "The treating clinician performs an appropriate assessment and decides whether further investigations, monitoring, treatment or specialist input may be required." },
  { i: ClipboardCheck, t: "Specialist involvement", d: "Where a condition requires specialist evaluation, the patient may be directed to the relevant medical or surgical department, subject to availability." },
  { i: FileSearch, t: "Diagnostic support", d: "Investigations are recommended when clinically appropriate. A test result is interpreted in the context of history and examination." },
  { i: FileCheck2, t: "Treatment discussion", d: "The clinician discusses treatment options, expected benefits, possible risks, alternatives and follow-up requirements." },
  { i: Repeat, t: "Continuity and follow-up", d: "Some conditions need ongoing review, medication adjustment, repeat investigations or coordination between specialties." },
];

export default function About() {
  return (
    <>
      <JsonLd data={faqLd(ABOUT_FAQ)} />
      <PageHero
        eyebrow="About us"
        title="About Metro Multi Speciality Hospital"
        intro="A healthcare institution in Rahatani, Pimpri-Chinchwad, offering medical and surgical specialties, diagnostic investigations and inpatient care."
        crumbs={[{ name: "About" }]}
      />

      <section className="container-x grid gap-12 py-20 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <SectionHead eyebrow="Who we are" title="Clear information for patients and families" />
          <div className="prose-med mt-6">
            <p>Metro Multi Speciality Hospital is located in Rahatani, Pimpri-Chinchwad, Maharashtra. The hospital offers services across medical and surgical specialties, diagnostic investigations and inpatient care, including Diabetology, General Medicine, Cardiology, Neurology, Nephrology, Orthopaedics, Gynaecology and General Surgery, alongside other departments.</p>
            <p>The purpose of this website is to give patients and families clear information about the hospital&apos;s services, medical teams, facilities and processes, so that they can understand which specialty may be relevant and how to obtain further information.</p>
          </div>
        </Reveal>
        <Stagger className="grid grid-cols-2 gap-4">
          {[
            { v: `${SITE.facts.beds}`, l: "Inpatient beds" },
            { v: `${SITE.facts.icuBeds}`, l: "ICU beds" },
            { v: `${SITE.facts.specialties}`, l: "Specialties listed" },
            { v: "6", l: "Diagnostic services listed" },
          ].map((s) => (
            <Item key={s.l}>
              <div className="card p-7 text-center">
                <p className="bg-gradient-to-br from-blue-600 to-navy-800 bg-clip-text text-5xl font-extrabold text-transparent">{s.v}</p>
                <p className="mt-2 font-semibold">{s.l}</p>
              </div>
            </Item>
          ))}
          <p className="col-span-2 text-xs">*Figures are as listed by the hospital. Please confirm current capacity and emergency arrangements with reception.</p>
        </Stagger>
      </section>

      <section className="bg-cloud py-20">
        <div className="container-x">
          <Reveal><SectionHead center eyebrow="Our approach" title="Our approach to patient care" /></Reveal>
          <Stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <Item key={s.t}>
                <div className="card card-hover h-full p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-navy-800 text-white"><s.i className="h-6 w-6" aria-hidden /></span>
                    <span className="text-4xl font-extrabold text-mist">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-xl">{s.t}</h3>
                  <p className="mt-2 leading-relaxed">{s.d}</p>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 lg:grid-cols-2">
        <Reveal>
          <SectionHead eyebrow="Infrastructure" title="Hospital infrastructure" />
          <div className="prose-med mt-6">
            <p>The hospital lists a {SITE.facts.beds}-bed facility and a {SITE.facts.icuBeds}-bed ICU, along with patient rooms, ward facilities and medical equipment. Details of operation theatre facilities, monitoring equipment, patient accommodation and diagnostic equipment are available on the Facilities page.</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionHead eyebrow="Safety" title="Quality, safety & patient rights" />
          <ul className="mt-6 space-y-4">
            {[
              [ShieldCheck, "Registrations and accreditation details are published only where documentary evidence is available."],
              [Lock, "Confidentiality, consent and privacy information is presented in the Patient Information section."],
              [Scale, "Patient rights, grievance contact and infection-prevention information are available to patients and attendants."],
              [BedDouble, "Admission, visiting and discharge processes are explained in advance."],
            ].map(([I, t], i) => {
              const Icon = I as typeof Lock;
              return (
                <li key={i} className="flex gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-mist text-blue-600"><Icon className="h-5 w-5" aria-hidden /></span><span className="pt-1.5">{t as string}</span></li>
              );
            })}
          </ul>
        </Reveal>
      </section>

      <section className="bg-cloud py-20">
        <div className="container-x max-w-3xl">
          <Reveal><SectionHead center eyebrow="FAQ" title="About the hospital" /></Reveal>
          <div className="mt-10"><Faq items={ABOUT_FAQ} /></div>
        </div>
      </section>
    </>
  );
}
