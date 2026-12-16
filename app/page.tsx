import { ArrowRight, CalendarCheck, Droplets, Footprints, Activity, ScanLine, HeartPulse, Waves, TestTube2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DeptCard } from "@/components/Cards";
import { DiabetesBanner } from "@/components/DiabetesBanner";
import { Faq } from "@/components/Faq";
import { HeroVisual } from "@/components/HeroVisual";
import { faqLd, JsonLd } from "@/components/JsonLd";
import { CountUp, Item, Reveal, Stagger } from "@/components/motion";
import { HOME } from "@/lib/content";
import { ARTICLES, D } from "@/lib/diabetes";
import { DEPARTMENTS } from "@/lib/departments";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

const diabetesLinks: [string, string][] = [
  ["types", "Understanding the different types of diabetes"], ["symptoms", D.symptoms.h!], ["when", D.when.h!], ["diagnosis", D.diagnosisIntro.h!],
  ["monitoring", D.monitoring.h!], ["management", "Medical management of diabetes"], ["complications", "Diabetes-related complications and screening"],
  ["pregnancy", D.pregnancy.h!], ["bring", D.bring.h!], ["faq", "Diabetes FAQs"],
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd(HOME.faq)} />

      <DiabetesBanner />

      {/* HERO */}
      <section className="relative overflow-hidden bg-white">
        <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[46%] bg-mist lg:block" />
        <div className="container-x relative grid items-center gap-10 pb-20 pt-10 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-16">
          <div>
            <Reveal delay={0.05}><h1 className="text-[2.4rem] leading-[1.06] sm:text-5xl lg:text-[3.4rem]">{HOME.h1}</h1></Reveal>
            <Reveal delay={0.12}><p className="mt-6 max-w-xl text-lg leading-relaxed">{HOME.hero[0]}</p></Reveal>
            <Reveal delay={0.18}><p className="mt-4 max-w-xl leading-relaxed">{HOME.hero[1]}</p></Reveal>
            <Reveal delay={0.24} className="mt-8 flex flex-wrap gap-3">
              <Link href="/services" className="btn btn-primary">Explore Medical Departments</Link>
              <Link href="/doctors" className="btn btn-blue">View Our Doctors</Link>
              <Link href="/patient-information" className="btn btn-ghost">Patient Information</Link>
              <Link href="/contact" className="btn btn-ghost"><CalendarCheck className="h-4 w-4" aria-hidden /> Contact the Hospital</Link>
            </Reveal>
            <Reveal delay={0.32}>
              <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-5">
                {[{ n: SITE.facts.specialties, s: "", l: "listed specialties" }, { n: SITE.facts.beds, s: "", l: "bed hospital" }, { n: SITE.facts.icuBeds, s: "", l: "bed ICU" }].map((x) => (
                  <li key={x.l}><span className="block text-4xl font-extrabold text-navy-800"><CountUp to={x.n} suffix={x.s} /></span><span className="text-sm font-semibold">{x.l}</span></li>
                ))}
              </ul>
            </Reveal>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* DIABETES – PRIORITY */}
      <section className="relative isolate overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
        <Image src={IMG.medicines} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-25" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-900/60" />
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-1.5 text-sm font-bold"><Droplets className="h-4 w-4" aria-hidden /> Diabetology</span>
            <h2 className="mt-5 text-3xl !text-white sm:text-5xl">Diabetes Care and Diabetology Services in Pimpri-Chinchwad</h2>
            <p className="mt-5 text-lg leading-relaxed text-sky-100">{D.intro1.p![0]}</p>
            <p className="mt-4 leading-relaxed text-sky-100/90">{D.intro2.p![0]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services/diabetology" className="btn btn-primary">Diabetology <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link href="/services/diabetology#faq" className="btn btn-light">Diabetes FAQs</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur">
              <ul className="grid gap-1">
                {diabetesLinks.map(([id, l]) => (
                  <li key={id}><Link href={`/services/diabetology#${id}`} className="group flex items-center justify-between gap-3 rounded-xl px-4 py-3 font-semibold transition-colors hover:bg-white/10"><span>{l}</span><ArrowRight className="h-4 w-4 shrink-0 text-sky-300 transition-transform group-hover:translate-x-1" aria-hidden /></Link></li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-2">
        <Reveal x={-24} className="relative">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]"><Image src={IMG.reception} alt="" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" /></div>
          <div className="absolute -bottom-8 -right-4 hidden h-48 w-56 overflow-hidden rounded-3xl border-[6px] border-white shadow-xl sm:block"><Image src={IMG.ward} alt="" fill sizes="224px" className="object-cover" /></div>
        </Reveal>
        <Reveal>
          <p className="eyebrow">{HOME.introH}</p>
          <p className="mt-5 text-lg leading-relaxed">{HOME.intro}</p>
          <Link href="/about" className="btn btn-blue mt-8">About Us <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </Reveal>
      </section>

      {/* DEPARTMENTS */}
      <section className="bg-cloud py-24">
        <div className="container-x">
          <Reveal><h2 className="text-3xl sm:text-4xl">Medical departments</h2></Reveal>
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.05}>
            {DEPARTMENTS.filter((d) => d.home).map((d) => <Item key={d.slug}><DeptCard d={d} /></Item>)}
          </Stagger>
          <Reveal className="card mt-8 p-7">
            <h3 className="text-xl">{HOME.otherH}</h3>
            <p className="mt-2 leading-relaxed">{HOME.other}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {DEPARTMENTS.filter((d) => !d.home).map((d) => <Link key={d.slug} href={`/services/${d.slug}`} className="rounded-full bg-mist px-4 py-1.5 text-sm font-semibold text-blue-600 hover:bg-blue-600 hover:text-white">{d.name}</Link>)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* DIAGNOSTICS */}
      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl">{HOME.diagnosticH}</h2>
          <p className="mt-4 leading-relaxed">{HOME.diagnostic}</p>
          <Stagger className="mt-6 grid grid-cols-2 gap-3" gap={0.05}>
            {[[ScanLine, "X-ray"], [Waves, "Sonography / ultrasonography"], [Activity, "ECG"], [HeartPulse, "2D Echo"], [Footprints, "Treadmill Test (TMT)"], [TestTube2, "Pathology and blood investigations"]].map(([I, l]) => {
              const Icon = I as typeof Activity;
              return <Item key={l as string}><div className="flex items-center gap-3 rounded-xl border border-line p-4 font-bold text-ink"><Icon className="h-5 w-5 shrink-0 text-red-600" aria-hidden />{l as string}</div></Item>;
            })}
          </Stagger>
          <Link href="/diagnostics" className="btn btn-blue mt-8">Diagnostic Services <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </Reveal>
        <Reveal x={24}><div className="relative aspect-square overflow-hidden rounded-[2rem] rounded-tl-[7rem]"><Image src={IMG.radiology} alt="" fill sizes="(min-width:1024px) 520px, 100vw" className="object-cover" /></div></Reveal>
      </section>

      {/* FACILITIES + PATIENT INFO */}
      <section className="bg-navy-950 py-24 text-white">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-3xl !text-white sm:text-4xl">{HOME.facilitiesH}</h2>
            <p className="mt-4 leading-relaxed text-sky-100">{HOME.facilities}</p>
            <Link href="/facilities" className="btn btn-light mt-8">Hospital Facilities <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-3xl"><Image src={IMG.ward} alt="" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" /></div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl !text-white sm:text-4xl">{HOME.patientH}</h2>
            <p className="mt-4 leading-relaxed text-sky-100">{HOME.patient}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/patient-information" className="btn btn-light">Patient Information</Link>
              <Link href="/insurance" className="btn btn-primary">Insurance and Cashless Facilities</Link>
            </div>
            <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-3xl"><Image src={IMG.consult} alt="" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" /></div>
          </Reveal>
        </div>
      </section>

      {/* HEALTH EDUCATION */}
      <section className="container-x py-24">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl">{HOME.healthH}</h2>
          <p className="mt-4 max-w-3xl leading-relaxed">{HOME.health}</p>
        </Reveal>
        <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
          {ARTICLES.slice(0, 3).map((a) => (
            <Item key={a.slug}>
              <Link href={`/blog/${a.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden"><Image src={IMG.medicines} alt="" fill sizes="400px" className="object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="flex flex-1 items-start justify-between gap-3 p-6"><h3 className="text-xl">{a.title}</h3><ArrowRight className="mt-1 h-5 w-5 shrink-0 text-red-600" aria-hidden /></div>
              </Link>
            </Item>
          ))}
        </Stagger>
        <Link href="/blog" className="btn btn-ghost mt-8">Blog <ArrowRight className="h-4 w-4" aria-hidden /></Link>
      </section>

      {/* FAQ */}
      <section className="bg-cloud py-24">
        <div className="container-x max-w-3xl">
          <Reveal><h2 className="text-3xl sm:text-4xl">Home page FAQ</h2></Reveal>
          <div className="mt-8"><Faq items={HOME.faq} /></div>
        </div>
      </section>
    </>
  );
}
