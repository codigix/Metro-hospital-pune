import {
  ArrowRight, BedDouble, CalendarCheck, Check, ClipboardList, Droplets, Eye, FileSearch, Footprints, HeartHandshake,
  MapPin, Siren, Stethoscope, Syringe, Baby, TestTube2, Activity, ScanLine, HeartPulse, Waves,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DeptCard, DoctorCard, EmergencyNotice } from "@/components/Cards";
import { Faq } from "@/components/Faq";
import { HeroVisual } from "@/components/HeroVisual";
import { faqLd, JsonLd } from "@/components/JsonLd";
import { CountUp, Item, Reveal, Stagger } from "@/components/motion";
import { SectionHead } from "@/components/PageHero";
import { SymptomFinder } from "@/components/SymptomFinder";
import { POSTS } from "@/lib/blog";
import { DEPARTMENTS } from "@/lib/departments";
import { DOCTORS } from "@/lib/doctors";
import { HOME_FAQ } from "@/lib/faqs";
import { blogImage, IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd(HOME_FAQ)} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-white">
        <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[46%] bg-mist lg:block" />
        <div className="container-x relative grid items-center gap-10 pb-20 pt-10 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-16">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-1.5 text-[13px] font-bold text-navy-800">
                <MapPin className="h-3.5 w-3.5 text-red-600" aria-hidden /> Rahatani, Pimpri-Chinchwad
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-[2.5rem] leading-[1.05] sm:text-6xl">
                Healthcare services across{" "}
                <span className="relative whitespace-nowrap text-red-600">
                  multiple
                  <svg aria-hidden viewBox="0 0 200 12" className="absolute -bottom-2 left-0 w-full text-red-600/30" preserveAspectRatio="none"><path d="M2 9C50 2 150 2 198 9" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" /></svg>
                </span>{" "}
                medical specialties
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed">
                Consultations, inpatient care, critical care and diagnostic services at Metro Multi Speciality Hospital &amp; I.C.U. Explore our departments, doctors and patient services.
              </p>
            </Reveal>
            <Reveal delay={0.24} className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary"><CalendarCheck className="h-4 w-4" aria-hidden /> Book Appointment</Link>
              <Link href="/services" className="btn btn-ghost">Explore Departments <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </Reveal>
            <Reveal delay={0.32}>
              <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-5">
                {[
                  { n: SITE.facts.specialties, s: "+", l: "Specialties listed" },
                  { n: SITE.facts.beds, s: "", l: "Inpatient beds" },
                  { n: SITE.facts.icuBeds, s: "", l: "ICU beds" },
                ].map((x) => (
                  <li key={x.l}>
                    <span className="block text-4xl font-extrabold text-navy-800"><CountUp to={x.n} suffix={x.s} /></span>
                    <span className="text-sm font-semibold">{x.l}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="container-x relative z-10 -mt-12">
        <Reveal>
          <div className="grid overflow-hidden rounded-3xl bg-white shadow-2xl shadow-navy-900/15 ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {[
              { i: Stethoscope, t: "Find a Doctor", d: "Browse our specialists", h: "/doctors" },
              { i: Droplets, t: "Diabetes Care", d: "Detailed diabetes guide", h: "/services/diabetology" },
              { i: Siren, t: "Emergency", d: "When to seek urgent help", h: "/emergency" },
              { i: MapPin, t: "Get Directions", d: "Godambe Chowk, Rahatani", h: "/contact" },
            ].map((q) => (
              <Link key={q.t} href={q.h} className="group flex items-center gap-4 p-6 transition-colors hover:bg-mist">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-red-50 text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white"><q.i className="h-6 w-6" aria-hidden /></span>
                <span className="flex-1"><span className="block text-lg font-extrabold text-ink">{q.t}</span><span className="text-sm">{q.d}</span></span>
                <ArrowRight className="h-5 w-5 text-blue-600 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ABOUT SPLIT */}
      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-2">
        <Reveal x={-24} className="relative">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
            <Image src={IMG.reception} alt="Hospital reception and nursing station" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden h-48 w-56 overflow-hidden rounded-3xl border-[6px] border-white shadow-xl sm:block">
            <Image src={IMG.ward} alt="Inpatient ward" fill sizes="224px" className="object-cover" />
          </div>
        </Reveal>
        <Reveal>
          <SectionHead eyebrow="About the hospital" title="Different specialties. One institution." />
          <p className="mt-5 text-lg leading-relaxed">
            Healthcare needs range from routine assessment to ongoing care for long-term conditions. A multispeciality hospital brings clinical disciplines and diagnostic services together, so your care can be coordinated.
          </p>
          <ul className="mt-6 space-y-3">
            {["Medical and surgical specialties", "In-house diagnostics: X-ray, USG, ECG, 2D Echo, TMT and lab", "Inpatient accommodation and an intensive care unit", "Referral between specialties when needed"].map((t) => (
              <li key={t} className="flex gap-3 font-semibold text-ink"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-600 text-white"><Check className="h-3.5 w-3.5" aria-hidden /></span>{t}</li>
            ))}
          </ul>
          <Link href="/about" className="btn btn-blue mt-8">About us <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </Reveal>
      </section>

      {/* FINDER */}
      <section className="bg-cloud py-24">
        <div className="container-x">
          <Reveal><SectionHead center eyebrow="Find the right department" title="Not sure where to start?" intro="Pick a concern to see which department may be relevant." /></Reveal>
          <Reveal delay={0.1} className="mt-12"><SymptomFinder /></Reveal>
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section className="container-x py-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Medical departments" title="Our specialties" intro="Please confirm current availability of each department with reception." />
            <Link href="/services" className="btn btn-ghost">All {DEPARTMENTS.length} departments <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </Reveal>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.05}>
          {DEPARTMENTS.slice(0, 8).map((d) => <Item key={d.slug}><DeptCard d={d} /></Item>)}
        </Stagger>
      </section>

      {/* DIABETES */}
      <section className="bg-mist py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Reveal x={-24} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] rounded-bl-[7rem]">
              <Image src={IMG.consult} alt="Doctor discussing a care plan with a patient" fill sizes="(min-width:1024px) 520px, 100vw" className="object-cover" />
            </div>
            <div className="absolute -right-3 bottom-10 rounded-2xl bg-white p-4 shadow-xl sm:-right-6">
              <p className="text-xs font-bold uppercase tracking-widest text-red-600">Priority specialty</p>
              <p className="text-lg font-extrabold text-ink">Diabetology</p>
            </div>
          </Reveal>
          <Reveal>
            <SectionHead eyebrow="Diabetes care" title="Diabetes care in Pimpri-Chinchwad" intro="Understand types of diabetes, symptoms, HbA1c and glucose testing, treatment approaches and screening for complications." />
            <Stagger className="mt-8 grid gap-4 sm:grid-cols-2" gap={0.07}>
              {[
                { i: Droplets, t: "Glucose & HbA1c", d: "Diagnosis and monitoring" },
                { i: Syringe, t: "Medicines & insulin", d: "Individualised treatment" },
                { i: Footprints, t: "Foot care", d: "Daily checks and screening" },
                { i: Eye, t: "Complication screening", d: "Eyes, kidneys, nerves, heart" },
                { i: Baby, t: "Children & pregnancy", d: "Age-appropriate care" },
                { i: ClipboardList, t: "Follow-up plans", d: "Regular review" },
              ].map((x) => (
                <Item key={x.t}>
                  <div className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mist text-blue-600"><x.i className="h-5 w-5" aria-hidden /></span>
                    <span><span className="block font-bold text-ink">{x.t}</span><span className="text-sm">{x.d}</span></span>
                  </div>
                </Item>
              ))}
            </Stagger>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services/diabetology" className="btn btn-primary">Read the diabetes guide <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link href="/blog" className="btn btn-ghost">Diabetes articles</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DIAGNOSTICS */}
      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <SectionHead eyebrow="Diagnostics" title="Diagnostic & supportive services" intro="Tests are chosen by your clinician based on symptoms, examination and the clinical question. Please confirm timings and preparation." />
          <Stagger className="mt-8 grid grid-cols-2 gap-3" gap={0.05}>
            {[
              [ScanLine, "X-ray"], [Waves, "Ultrasonography"], [Activity, "ECG"], [HeartPulse, "2D Echo"], [Footprints, "Treadmill test"], [TestTube2, "Pathology & blood tests"],
            ].map(([I, l]) => {
              const Icon = I as typeof Activity;
              return <Item key={l as string}><div className="flex items-center gap-3 rounded-xl border border-line p-4 font-bold text-ink"><Icon className="h-5 w-5 text-red-600" aria-hidden />{l as string}</div></Item>;
            })}
          </Stagger>
          <Link href="/diagnostics" className="btn btn-blue mt-8">About diagnostics <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </Reveal>
        <Reveal x={24}>
          <div className="relative aspect-square overflow-hidden rounded-[2rem] rounded-tl-[7rem]">
            <Image src={IMG.radiology} alt="Clinicians reviewing diagnostic scans" fill sizes="(min-width:1024px) 520px, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </section>

      {/* FACILITIES */}
      <section className="bg-navy-950 py-24 text-white">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl"><p className="eyebrow !text-sky-400 before:!bg-sky-400">Facilities</p><h2 className="mt-3 text-3xl !text-white sm:text-4xl">Care environment &amp; support services</h2></div>
              <Link href="/facilities" className="btn btn-light">All facilities <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </Reveal>
          <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { img: IMG.ward, t: "Inpatient accommodation", d: "Ward and room categories for admitted patients." },
              { img: IMG.theatre, t: "Surgical & critical care", d: `${SITE.facts.icuBeds}-bed ICU and surgical services.` },
              { img: IMG.medicines, t: "Pharmacy & support", d: "Pharmacy, pathology, physiotherapy and ambulance support." },
            ].map((f) => (
              <Item key={f.t}>
                <Link href="/facilities" className="group relative block aspect-[4/5] overflow-hidden rounded-3xl">
                  <Image src={f.img} alt="" fill sizes="(min-width:768px) 400px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7"><h3 className="text-2xl !text-white">{f.t}</h3><p className="mt-1 text-sky-100">{f.d}</p></div>
                </Link>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* DOCTORS */}
      <section className="container-x py-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Our doctors" title="Meet the medical team" intro="Specialists across medicine, surgery, cardiology, neurology, nephrology, gynaecology and more." />
            <Link href="/doctors" className="btn btn-ghost">View all doctors <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </Reveal>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.07}>
          {DOCTORS.filter((d) => ["cardiology", "neurology", "nephrology", "general-medicine"].includes(d.dept)).map((d) => <Item key={d.name}><DoctorCard d={d} /></Item>)}
        </Stagger>
      </section>

      {/* JOURNEY */}
      <section className="bg-cloud py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <Reveal x={-24}>
            <div className="lg:sticky lg:top-28">
              <SectionHead eyebrow="Our approach" title="How a consultation works" intro="A clear path from your first conversation to follow-up." />
              <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-[2rem] lg:block">
                <Image src={IMG.care} alt="Caring hands" fill sizes="480px" className="object-cover" />
              </div>
            </div>
          </Reveal>
          <ol className="relative space-y-6 border-l-2 border-dashed border-sky-200 pl-8">
            {[
              { i: HeartHandshake, t: "Understanding your concern", d: "A discussion of symptoms, medical history, current medicines and previous investigations." },
              { i: Stethoscope, t: "Clinical assessment", d: "Examination by the treating clinician, who decides on further tests, monitoring or specialist input." },
              { i: FileSearch, t: "Diagnostic support", d: "Tests are advised only when clinically appropriate and are read in context." },
              { i: ClipboardList, t: "Treatment discussion", d: "Options, expected benefits, possible risks, alternatives and follow-up are discussed with you." },
              { i: BedDouble, t: "Specialist & inpatient care", d: "Referral to the relevant department or admission when needed, subject to availability." },
              { i: CalendarCheck, t: "Continuity & follow-up", d: "Review, medicine adjustment and repeat tests depending on your condition." },
            ].map((s, i) => (
              <li key={s.t} className="relative">
                <Reveal y={20}>
                  <span className="absolute -left-[3.15rem] top-4 grid h-9 w-9 place-items-center rounded-full bg-red-600 text-sm font-extrabold text-white ring-4 ring-cloud">{i + 1}</span>
                  <div className="card flex gap-4 p-6"><s.i className="mt-1 h-6 w-6 shrink-0 text-blue-600" aria-hidden /><div><h3 className="text-lg">{s.t}</h3><p className="mt-1 leading-relaxed">{s.d}</p></div></div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* BLOG */}
      <section className="container-x py-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Health education" title="Reliable health information" intro="Plain-language articles on common conditions and when to seek care." />
            <Link href="/blog" className="btn btn-ghost">All articles <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </Reveal>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p) => (
            <Item key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden"><Image src={blogImage(p.category)} alt="" fill sizes="400px" className="object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="w-fit rounded-full bg-mist px-3 py-1 text-xs font-bold text-blue-600">{p.category}</span>
                  <h3 className="mt-3 text-xl">{p.title}</h3>
                  <p className="mt-2 flex-1">{p.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-red-600">Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                </div>
              </Link>
            </Item>
          ))}
        </Stagger>
      </section>

      {/* FAQ */}
      <section className="bg-cloud py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <SectionHead eyebrow="FAQ" title="Frequently asked questions" intro="Quick answers about location, departments, timings and emergencies." />
            <div className="mt-8"><EmergencyNotice /></div>
          </Reveal>
          <Reveal delay={0.1}><Faq items={HOME_FAQ} /></Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x py-20">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] p-10 text-center text-white sm:p-16">
            <Image src={IMG.reception} alt="" fill sizes="1200px" className="-z-20 object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-950/95 to-navy-800/85" />
            <h2 className="mx-auto max-w-2xl text-3xl !text-white sm:text-4xl">Need to speak with the hospital?</h2>
            <p className="mx-auto mt-4 max-w-xl text-sky-100">Contact reception to confirm doctor availability, consultation timings and services before you visit.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn btn-primary">Contact the hospital</Link>
              <Link href="/patient-information" className="btn btn-light">Patient information</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
