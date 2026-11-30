import {
  Activity, ArrowRight, Baby, Bean, Droplets, Dumbbell, Eye, Footprints, HeartPulse, ListChecks, MapPin, Salad, Smile, Syringe, TestTube2, Users2, Zap, AlertTriangle, CalendarCheck, ClipboardList, Info,
} from "lucide-react";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { breadcrumbLd, faqLd, JsonLd } from "@/components/JsonLd";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PassageBody } from "@/components/Passage";
import { PageHero } from "@/components/PageHero";
import { ARTICLES, D, DIABETES_FAQ } from "@/lib/diabetes";
import { IMG } from "@/lib/images";
import { meta } from "@/lib/meta";
import { fullAddress, SITE } from "@/lib/site";

export const metadata = meta(
  "Diabetologist in Pimpri Chinchwad | Diabetes Care at Metro Hospital",
  "Learn about diabetes evaluation, blood glucose monitoring, HbA1c testing and diabetes-related care at Metro Multi Speciality Hospital, Rahatani, Pimpri-Chinchwad.",
  "/services/diabetology"
);

const toc = [
  ["types", "Understanding the different types of diabetes"], ["symptoms", "Symptoms"], ["when", "When to consult"], ["diagnosis", "How diabetes is diagnosed"],
  ["monitoring", "Monitoring"], ["management", "Medical management"], ["complications", "Complications and screening"], ["pregnancy", "Pregnancy and older adults"],
  ["bring", "What to bring"], ["listed", "Services listed by the hospital"], ["local", "Local diabetes search information"], ["faq", "Diabetes FAQs"], ["articles", "Health education"],
];

const typeCards = [
  { k: "type1", i: Syringe }, { k: "type2", i: Activity }, { k: "gestational", i: Baby }, { k: "prediabetes", i: Droplets }, { k: "children", i: Users2 },
];
const tests = ["fasting", "postmeal", "hba1c", "ogtt", "otherTests"];
const care = [{ k: "nutrition", i: Salad }, { k: "activity", i: Dumbbell }, { k: "medicines", i: TestTube2 }, { k: "insulin", i: Syringe }, { k: "hypo", i: Zap }];
const comps = [{ k: "eye", i: Eye }, { k: "kidney", i: Bean }, { k: "neuropathy", i: Zap }, { k: "foot", i: Footprints }, { k: "cardio", i: HeartPulse }, { k: "oral", i: Smile }];

export default function Diabetology() {
  return (
    <>
      <JsonLd
        data={[
          faqLd(DIABETES_FAQ),
          breadcrumbLd(SITE.url, [{ name: "Home", href: "/" }, { name: "Medical Services", href: "/services" }, { name: "Diabetology", href: "/services/diabetology" }]),
          { "@context": "https://schema.org", "@type": "MedicalWebPage", name: "Diabetes Care and Diabetology Services in Pimpri-Chinchwad", about: { "@type": "MedicalCondition", name: "Diabetes mellitus" }, audience: { "@type": "PatientsAudience" } },
        ]}
      />
      <PageHero
        image={IMG.medicines}
        title="Diabetes Care and Diabetology Services in Pimpri-Chinchwad"
        intro={D.intro1.p![0]}
        crumbs={[{ name: "Medical Services", href: "/services" }, { name: "Diabetology" }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary"><CalendarCheck className="h-4 w-4" aria-hidden /> Contact the Hospital</Link>
          <a href="#faq" className="btn btn-light">Diabetes FAQs</a>
        </div>
      </PageHero>

      <div className="container-x grid gap-10 py-14 lg:grid-cols-[16rem_1fr]">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-28 rounded-2xl border border-line bg-white p-4">
            <p className="mb-2 px-2 text-xs font-extrabold uppercase tracking-widest text-red-600">Diabetology</p>
            <ul className="space-y-0.5">{toc.map(([id, l]) => <li key={id}><a href={`#${id}`} className="block rounded-lg px-3 py-1.5 text-sm font-semibold hover:bg-mist hover:text-blue-600">{l}</a></li>)}</ul>
          </nav>
        </aside>

        <div className="min-w-0 space-y-20">
          <Reveal>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="card p-7"><Droplets className="h-8 w-8 text-red-600" aria-hidden /><PassageBody x={D.intro2} className="mt-3" /></div>
              <div className="card bg-mist p-7"><MapPin className="h-8 w-8 text-blue-600" aria-hidden /><PassageBody x={D.intro3} className="mt-3" /></div>
            </div>
          </Reveal>

          <section id="types">
            <Reveal><h2 className="text-3xl">Understanding the different types of diabetes</h2></Reveal>
            <Stagger className="mt-8 grid gap-5 md:grid-cols-2">
              {typeCards.map(({ k, i: Icon }, idx) => (
                <Item key={k} className={idx === 4 ? "md:col-span-2" : ""}>
                  <div className="card card-hover h-full p-7">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-navy-800 text-white"><Icon className="h-6 w-6" aria-hidden /></span>
                    <h3 className="mt-4 text-xl">{D[k].h}</h3>
                    <PassageBody x={D[k]} className="mt-2" />
                  </div>
                </Item>
              ))}
            </Stagger>
          </section>

          <section id="symptoms">
            <Reveal><h2 className="text-3xl">{D.symptoms.h}</h2><p className="mt-3 text-lg">{D.symptoms.lead}</p></Reveal>
            <Stagger className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" gap={0.04}>
              {D.symptoms.list!.map((s) => <Item key={s}><div className="card flex h-full items-center gap-3 p-4"><Droplets className="h-5 w-5 shrink-0 text-sky-400" aria-hidden /><span className="font-semibold text-ink">{s}</span></div></Item>)}
            </Stagger>
            <p className="mt-6 rounded-2xl bg-mist p-5 leading-relaxed">{D.symptoms.after}</p>
          </section>

          <section id="when" className="grid gap-5 md:grid-cols-2">
            <Reveal className="card p-7"><ListChecks className="h-7 w-7 text-blue-600" aria-hidden /><h2 className="mt-4 text-2xl">{D.when.h}</h2><p className="mt-3 leading-relaxed">{D.when.p![0]}</p></Reveal>
            <Reveal delay={0.1} className="rounded-2xl border border-red-600/25 bg-red-50 p-7"><AlertTriangle className="h-7 w-7 text-red-600" aria-hidden /><p className="mt-4 leading-relaxed text-red-700">{D.when.p![1]}</p></Reveal>
          </section>

          <section id="diagnosis">
            <Reveal><h2 className="text-3xl">{D.diagnosisIntro.h}</h2><p className="mt-3 text-lg">{D.diagnosisIntro.p![0]}</p></Reveal>
            <Stagger className="mt-6 space-y-3" gap={0.06}>
              {tests.map((k, i) => (
                <Item key={k}><div className="card flex gap-5 p-6"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-red-600 font-extrabold text-white">{i + 1}</span><div><h3 className="text-lg">{D[k].h}</h3><p className="mt-1 leading-relaxed">{D[k].p![0]}</p></div></div></Item>
              ))}
            </Stagger>
          </section>

          <section id="monitoring">
            <Reveal className="rounded-3xl bg-gradient-to-br from-navy-900 to-blue-600 p-8 text-white sm:p-10">
              <h2 className="text-3xl !text-white">{D.monitoring.h}</h2>
              {D.monitoring.p!.map((t) => <p key={t} className="mt-4 leading-relaxed text-sky-100">{t}</p>)}
            </Reveal>
          </section>

          <section id="management">
            <Reveal><h2 className="text-3xl">Medical management of diabetes</h2></Reveal>
            <Stagger className="mt-8 grid gap-5 md:grid-cols-2">
              {care.map(({ k, i: Icon }) => (
                <Item key={k}><div className="card card-hover h-full p-7"><Icon className="h-8 w-8 text-red-600" aria-hidden /><h3 className="mt-4 text-xl">{D[k].h}</h3><PassageBody x={D[k]} className="mt-2" /></div></Item>
              ))}
            </Stagger>
          </section>

          <section id="complications">
            <Reveal><h2 className="text-3xl">Diabetes-related complications and screening</h2></Reveal>
            <Stagger className="mt-8 grid gap-5 md:grid-cols-2">
              {comps.map(({ k, i: Icon }) => (
                <Item key={k}><div className="card h-full p-7"><span className="grid h-12 w-12 place-items-center rounded-xl bg-mist text-blue-600"><Icon className="h-6 w-6" aria-hidden /></span><h3 className="mt-4 text-xl">{D[k].h}</h3><PassageBody x={D[k]} className="mt-2" /></div></Item>
              ))}
            </Stagger>
          </section>

          <section id="pregnancy" className="grid gap-5 md:grid-cols-2">
            <Reveal className="card p-7"><Baby className="h-7 w-7 text-blue-600" aria-hidden /><h2 className="mt-4 text-2xl">{D.pregnancy.h}</h2><PassageBody x={D.pregnancy} className="mt-2" /></Reveal>
            <Reveal delay={0.1} className="card p-7"><Users2 className="h-7 w-7 text-blue-600" aria-hidden /><h2 className="mt-4 text-2xl">{D.older.h}</h2><PassageBody x={D.older} className="mt-2" /></Reveal>
          </section>

          <section id="bring">
            <Reveal className="card p-8"><ClipboardList className="h-7 w-7 text-red-600" aria-hidden /><h2 className="mt-3 text-2xl">{D.bring.h}</h2><PassageBody x={D.bring} className="mt-4 grid gap-x-8 sm:grid-cols-2" /></Reveal>
          </section>

          <section id="listed">
            <Reveal className="rounded-3xl border border-line bg-cloud p-8"><Info className="h-7 w-7 text-blue-600" aria-hidden /><h2 className="mt-3 text-2xl">{D.listed.h}</h2><PassageBody x={D.listed} className="mt-3" /></Reveal>
          </section>

          <section id="local">
            <Reveal className="rounded-3xl border border-line bg-white p-8"><MapPin className="h-7 w-7 text-red-600" aria-hidden /><h2 className="mt-3 text-2xl">{D.local.h}</h2><PassageBody x={D.local} className="mt-3" /></Reveal>
          </section>

          <section id="faq">
            <Reveal><h2 className="text-3xl">Diabetes FAQs</h2></Reveal>
            <div className="mt-8"><Faq items={DIABETES_FAQ} /></div>
          </section>

          <section id="articles">
            <Reveal><h2 className="text-3xl">Health Education and Medical Information</h2></Reveal>
            <Stagger className="mt-6 grid gap-3 sm:grid-cols-2" gap={0.04}>
              {ARTICLES.map((a) => (
                <Item key={a.slug}><Link href={`/blog/${a.slug}`} className="card card-hover group flex items-center justify-between gap-3 p-4 font-bold text-ink">{a.title}<ArrowRight className="h-4 w-4 shrink-0 text-red-600 transition-transform group-hover:translate-x-1" aria-hidden /></Link></Item>
              ))}
            </Stagger>
          </section>

          <Reveal className="rounded-3xl bg-navy-900 p-8 text-white sm:p-10">
            <h2 className="text-2xl !text-white">{D.closing.h}</h2>
            <p className="mt-3 leading-relaxed text-sky-100">{D.closing.p![0]}</p>
            <p className="mt-4 text-sm text-sky-200">{fullAddress}</p>
            <Link href="/contact" className="btn btn-primary mt-6">Contact Us</Link>
          </Reveal>
        </div>
      </div>
    </>
  );
}
