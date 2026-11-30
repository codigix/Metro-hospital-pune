import { IMG } from "@/lib/images";
import {
  AlertTriangle, CalendarCheck, Droplets, Eye, Footprints, HeartPulse, ListChecks, MapPin, Syringe, TestTube2, Baby, Activity, Salad, Dumbbell, Smile, Users2, Bean, Zap,
} from "lucide-react";
import Link from "next/link";
import { EmergencyNotice } from "@/components/Cards";
import { Faq } from "@/components/Faq";
import { breadcrumbLd, faqLd, JsonLd } from "@/components/JsonLd";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { POSTS } from "@/lib/blog";
import { DIABETES_FAQ } from "@/lib/faqs";
import { meta } from "@/lib/meta";
import { fullAddress, MEDICAL_DISCLAIMER_SHORT, SITE } from "@/lib/site";

export const metadata = meta(
  "Diabetologist in Pimpri Chinchwad | Diabetes Care at Metro Hospital",
  "Learn about diabetes evaluation, blood glucose monitoring, HbA1c testing and diabetes-related care at Metro Multi Speciality Hospital, Rahatani, Pimpri-Chinchwad.",
  "/services/diabetology"
);

const toc = [
  ["types", "Types of diabetes"], ["symptoms", "Symptoms"], ["when", "When to consult"], ["diagnosis", "Diagnosis"],
  ["monitoring", "Monitoring"], ["management", "Management"], ["complications", "Complications"], ["special", "Special groups"],
  ["bring", "What to bring"], ["location", "Visit us"], ["faq", "FAQs"],
];

const types = [
  { i: Syringe, t: "Type 1 diabetes", d: "An autoimmune condition in which the immune system attacks the insulin-producing beta cells of the pancreas, so the body produces little or no insulin. People with Type 1 diabetes need insulin as part of treatment. It can develop in childhood, adolescence or adulthood.", n: "Sudden onset with vomiting, abdominal pain, deep or rapid breathing, drowsiness or confusion can signal a serious complication and needs urgent medical attention." },
  { i: Activity, t: "Type 2 diabetes", d: "Commonly associated with insulin resistance and a gradual reduction in the body's ability to produce enough insulin. Risk factors include family history, age, excess body weight, physical inactivity and previous gestational diabetes – but it can also occur without them.", n: "Some people have no obvious symptoms, so testing may be advised based on individual risk and clinical guidance." },
  { i: Baby, t: "Gestational diabetes", d: "High blood glucose first recognised during pregnancy. It needs antenatal assessment and follow-up; management may include nutrition guidance, activity where suitable, glucose monitoring and medication when recommended.", n: "Follow-up after delivery matters because gestational diabetes is associated with a higher future risk of Type 2 diabetes." },
  { i: Droplets, t: "Prediabetes", d: "Blood glucose above the normal range but below the diagnostic threshold for diabetes. It may indicate an increased risk of Type 2 diabetes and cardiovascular disease.", n: "A clinician can explain results and discuss lifestyle measures and follow-up." },
];

const symptoms = [
  "Frequent urination, including at night", "Increased thirst", "Increased hunger", "Unexplained weight loss", "Persistent tiredness or weakness",
  "Blurred vision", "Slow-healing cuts or wounds", "Repeated skin, urinary or other infections", "Tingling, burning or numbness in hands or feet",
];

const tests = [
  { t: "Fasting plasma glucose", d: "Measures blood glucose after a period of fasting. Your healthcare team explains the preparation and interpretation." },
  { t: "Post-meal (postprandial) glucose", d: "Measures glucose at a specified time after a meal; used in assessment or monitoring depending on the situation." },
  { t: "HbA1c", d: "Reflects the proportion of haemoglobin with glucose attached and estimates average glucose over about two to three months. Some forms of anaemia, haemoglobin variants, pregnancy and altered red-cell turnover can affect interpretation." },
  { t: "Oral glucose tolerance test", d: "Measures the body's response to a standardised glucose drink, used in selected situations including assessment for gestational diabetes." },
  { t: "Other tests", d: "Depending on your condition: kidney function, urine albumin, lipid profile, liver tests, blood pressure and other investigations. No single list suits everyone." },
];

const care = [
  { i: Salad, t: "Lifestyle & nutrition", d: "Advice may cover meal timing, carbohydrate sources, portion sizes, fibre-rich foods, protein, fats and beverages. There is no single meal plan for everyone – age, culture, food preferences, kidney function, pregnancy, activity and medicines all matter." },
  { i: Dumbbell, t: "Physical activity", d: "Regular activity can support glucose regulation, heart health, strength and wellbeing. The right type and intensity depend on age, fitness, heart status, complications and medicines. People using insulin or certain tablets may need advice on avoiding low glucose during or after exercise." },
  { i: TestTube2, t: "Oral & injectable medicines", d: "Several medicine classes are used in Type 2 diabetes. The choice depends on glucose levels, kidney and liver function, heart and kidney conditions, side-effect profile, cost and preference. Never start, stop or adjust medicines without your clinician's advice." },
  { i: Syringe, t: "Insulin", d: "Essential in Type 1 diabetes and sometimes needed in Type 2 or gestational diabetes. Care includes choosing a regimen, injection technique, storage and timing, glucose monitoring and recognising low glucose." },
  { i: Zap, t: "Preventing hypoglycaemia", d: "Low blood glucose can cause sweating, shaking, hunger, palpitations, dizziness, irritability, confusion or altered behaviour; severe episodes can cause seizures or loss of consciousness. People at risk should receive an individual action plan from their clinician." },
];

const complications = [
  { i: Eye, t: "Eye disease", d: "Persistently high glucose can damage retinal blood vessels; diabetes may also raise the risk of cataract and glaucoma. Regular retinal screening at intervals advised by your team can identify changes before vision is affected.", u: "Sudden vision loss or change needs urgent assessment." },
  { i: Bean, t: "Kidney disease", d: "Diabetes can damage the kidneys' small blood vessels, often without early symptoms. Monitoring may include eGFR and urine albumin-to-creatinine ratio; blood pressure and glucose management help reduce risk." },
  { i: Zap, t: "Neuropathy", d: "Nerve damage can cause burning, tingling, numbness, pain or reduced sensation, often beginning in the feet, and can make injuries harder to notice. Assessment includes symptom review and examination of sensation and reflexes." },
  { i: Footprints, t: "Foot care", d: "Nerve damage, reduced circulation, deformity and infection raise the risk of ulcers. Inspect your feet daily including soles and between toes, wear suitable footwear, avoid walking barefoot, and seek advice for blisters, cuts, colour change, swelling, warmth, discharge or wounds that are not healing.", u: "Do not treat a serious foot wound at home without medical assessment." },
  { i: HeartPulse, t: "Heart health", d: "Diabetes is associated with higher cardiovascular risk. Assessment may include blood pressure, cholesterol, smoking status, kidney health and family history.", u: "Chest pain, severe breathlessness, fainting or sudden neurological symptoms need emergency evaluation." },
  { i: Smile, t: "Oral & skin health", d: "Gum disease, dry mouth, skin infections and delayed wound healing can occur. Regular dental care, good hygiene and early review of persistent infections or wounds are part of diabetes care." },
];

export default function Diabetology() {
  const posts = POSTS.filter((p) => p.category === "Diabetes").slice(0, 6);
  return (
    <>
      <JsonLd
        data={[
          faqLd(DIABETES_FAQ),
          breadcrumbLd(SITE.url, [{ name: "Home", href: "/" }, { name: "Departments", href: "/services" }, { name: "Diabetology", href: "/services/diabetology" }]),
          {
            "@context": "https://schema.org", "@type": "MedicalWebPage", name: "Diabetes Care and Diabetology Services in Pimpri-Chinchwad",
            about: { "@type": "MedicalCondition", name: "Diabetes mellitus" }, audience: { "@type": "PatientsAudience" },
          },
        ]}
      />
      <PageHero
        image={IMG.medicines}
        eyebrow="Priority specialty"
        title="Diabetes Care and Diabetology Services in Pimpri-Chinchwad"
        intro="Diabetes is a long-term metabolic condition in which blood glucose stays higher than the normal range. Learn about types, symptoms, testing, treatment approaches and screening for complications."
        crumbs={[{ name: "Departments", href: "/services" }, { name: "Diabetology" }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary"><CalendarCheck className="h-4 w-4" aria-hidden /> Request a diabetes consultation</Link>
          <a href="#faq" className="btn btn-light">Read FAQs</a>
        </div>
      </PageHero>

      <div className="container-x grid gap-10 py-14 lg:grid-cols-[15rem_1fr]">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-28 rounded-2xl border border-line bg-white p-4">
            <p className="mb-2 px-2 text-xs font-extrabold uppercase tracking-widest text-red-600">On this page</p>
            <ul className="space-y-0.5">{toc.map(([id, l]) => <li key={id}><a href={`#${id}`} className="block rounded-lg px-3 py-1.5 text-sm font-semibold hover:bg-mist hover:text-blue-600">{l}</a></li>)}</ul>
          </nav>
        </aside>

        <div className="min-w-0 space-y-16">
          <Reveal>
            <div className="prose-med">
              <p className="text-lg">Glucose is an important source of energy, and insulin helps move glucose from the bloodstream into the body&apos;s cells. Diabetes can develop when the body does not produce enough insulin, does not use insulin effectively, or when other disease processes affect glucose regulation.</p>
              <p>People living with diabetes may need ongoing review, glucose monitoring, medication, nutrition planning, physical activity guidance and assessment for possible complications. The type of care depends on the type of diabetes, age, health status, other medical conditions, treatment response and individual circumstances.</p>
              <p>Metro Multi Speciality Hospital is located in Rahatani, Pimpri-Chinchwad. Patients seeking a diabetologist in Pimpri Chinchwad can use this page to understand the general scope of diabetes evaluation. Please confirm the current doctor, appointment schedule and available services with the hospital before visiting.</p>
            </div>
          </Reveal>

          <section id="types">
            <Reveal><h2 className="text-3xl">Understanding the different types of diabetes</h2></Reveal>
            <Stagger className="mt-8 grid gap-5 md:grid-cols-2">
              {types.map((t) => (
                <Item key={t.t}>
                  <div className="card card-hover h-full p-7">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-navy-800 text-white"><t.i className="h-6 w-6" aria-hidden /></span>
                    <h3 className="mt-4 text-xl">{t.t}</h3>
                    <p className="mt-2 leading-relaxed">{t.d}</p>
                    <p className="mt-3 rounded-lg bg-mist p-3 text-sm">{t.n}</p>
                  </div>
                </Item>
              ))}
              <Item className="md:col-span-2">
                <div className="card flex gap-5 p-7"><Users2 className="h-8 w-8 shrink-0 text-red-600" aria-hidden />
                  <div><h3 className="text-xl">Diabetes in children and adolescents</h3>
                    <p className="mt-2 leading-relaxed">Children need age-appropriate evaluation, treatment planning, education and family involvement. Type 1 diabetes is an important cause, although Type 2 can also occur in young people. Treatment should be guided by clinicians experienced in paediatric diabetes.</p></div></div>
              </Item>
            </Stagger>
          </section>

          <section id="symptoms">
            <Reveal><h2 className="text-3xl">Symptoms that may need diabetes evaluation</h2></Reveal>
            <Stagger className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" gap={0.04}>
              {symptoms.map((s) => <Item key={s}><div className="card flex items-center gap-3 p-4"><Droplets className="h-5 w-5 shrink-0 text-sky-400" aria-hidden /><span className="font-semibold text-ink">{s}</span></div></Item>)}
            </Stagger>
            <p className="mt-5 leading-relaxed">These symptoms can have causes other than diabetes. A blood test and clinical assessment are needed to find the cause. Some people with Type 2 diabetes have few or no symptoms, so testing may be appropriate based on risk factors and medical advice.</p>
          </section>

          <section id="when" className="grid gap-5 md:grid-cols-2">
            <Reveal className="card p-7">
              <ListChecks className="h-7 w-7 text-blue-600" aria-hidden />
              <h2 className="mt-4 text-2xl">When should someone consult a diabetes doctor?</h2>
              <p className="mt-3 leading-relaxed">If a screening test shows elevated glucose, an HbA1c is outside the normal range, symptoms suggest possible diabetes, diabetes is already diagnosed, medication needs review, glucose readings are often outside the agreed range, or there are concerns involving the eyes, kidneys, nerves, heart or feet.</p>
            </Reveal>
            <Reveal delay={0.1} className="rounded-2xl border border-red-600/25 bg-red-50 p-7">
              <AlertTriangle className="h-7 w-7 text-red-600" aria-hidden />
              <h2 className="mt-4 text-2xl text-red-700">Seek urgent care</h2>
              <p className="mt-3 leading-relaxed text-red-700">Severe weakness, confusion, repeated vomiting, difficulty breathing, loss of consciousness, severe dehydration or other acute symptoms need urgent medical care rather than waiting for a routine appointment.</p>
            </Reveal>
          </section>

          <section id="diagnosis">
            <Reveal><h2 className="text-3xl">How diabetes is diagnosed</h2><p className="mt-3">Diagnosis is based on accepted laboratory criteria and clinical context. Common tests include:</p></Reveal>
            <Stagger className="mt-6 space-y-3" gap={0.06}>
              {tests.map((t, i) => (
                <Item key={t.t}><div className="card flex gap-5 p-6"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-red-600 font-extrabold text-white">{i + 1}</span><div><h3 className="text-lg">{t.t}</h3><p className="mt-1 leading-relaxed">{t.d}</p></div></div></Item>
              ))}
            </Stagger>
          </section>

          <section id="monitoring">
            <Reveal className="rounded-3xl bg-gradient-to-br from-navy-900 to-blue-600 p-8 text-white sm:p-10">
              <h2 className="text-3xl !text-white">Understanding diabetes monitoring</h2>
              <p className="mt-4 leading-relaxed text-sky-100">Monitoring is individualised. Some people use a home glucose meter, while others may be advised to use continuous glucose monitoring. Frequency and timing depend on the type of diabetes, medicines, risk of hypoglycaemia, pregnancy status and treatment goals. Patients should be taught how to use devices correctly and how to respond to readings outside their agreed range.</p>
              <p className="mt-3 leading-relaxed text-sky-100">HbA1c is one part of follow-up. It is interpreted alongside glucose readings, symptoms, medicine use, hypoglycaemia episodes, other health conditions and your overall circumstances.</p>
            </Reveal>
          </section>

          <section id="management">
            <Reveal><h2 className="text-3xl">Medical management of diabetes</h2></Reveal>
            <Stagger className="mt-8 grid gap-5 md:grid-cols-2">
              {care.map((c) => (
                <Item key={c.t}><div className="card card-hover h-full p-7"><c.i className="h-8 w-8 text-red-600" aria-hidden /><h3 className="mt-4 text-xl">{c.t}</h3><p className="mt-2 leading-relaxed">{c.d}</p></div></Item>
              ))}
            </Stagger>
          </section>

          <section id="complications">
            <Reveal><h2 className="text-3xl">Diabetes-related complications and screening</h2></Reveal>
            <Stagger className="mt-8 grid gap-5 md:grid-cols-2">
              {complications.map((c) => (
                <Item key={c.t}>
                  <div className="card h-full p-7"><span className="grid h-12 w-12 place-items-center rounded-xl bg-mist text-blue-600"><c.i className="h-6 w-6" aria-hidden /></span>
                    <h3 className="mt-4 text-xl">{c.t}</h3><p className="mt-2 leading-relaxed">{c.d}</p>
                    {c.u && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-700">{c.u}</p>}</div>
                </Item>
              ))}
            </Stagger>
          </section>

          <section id="special" className="grid gap-5 md:grid-cols-2">
            <Reveal className="card p-7"><Baby className="h-7 w-7 text-blue-600" aria-hidden /><h2 className="mt-4 text-2xl">Diabetes during pregnancy</h2><p className="mt-2 leading-relaxed">Pregnancy with pre-existing or gestational diabetes needs coordinated care. Glucose targets and treatment plans differ during pregnancy and should be managed by the obstetric and diabetes care team. Medication decisions must be pregnancy-specific, and follow-up after delivery is important.</p></Reveal>
            <Reveal delay={0.1} className="card p-7"><Users2 className="h-7 w-7 text-blue-600" aria-hidden /><h2 className="mt-4 text-2xl">Diabetes care in older adults</h2><p className="mt-2 leading-relaxed">Treatment goals consider general health, frailty, cognition, kidney function, nutrition, risk of falls, medication burden and the person&apos;s ability to manage treatment. A plan suitable for one person may not suit another.</p></Reveal>
          </section>

          <section id="bring">
            <Reveal className="card p-8">
              <h2 className="text-2xl">What to bring to a diabetes consultation</h2>
              <ul className="prose-med mt-4 grid gap-x-8 sm:grid-cols-2">
                {["Previous blood glucose and HbA1c reports", "Current medication list, including insulin and supplements", "Home glucose readings or monitoring reports", "Previous kidney, cholesterol or eye reports", "Details of allergies and other medical conditions", "Questions about symptoms, medicines, diet, activity or monitoring"].map((x) => <li key={x}>{x}</li>)}
              </ul>
            </Reveal>
          </section>

          <section id="location">
            <Reveal className="grid gap-6 rounded-3xl border border-line bg-cloud p-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h2 className="flex items-center gap-2 text-2xl"><MapPin className="h-6 w-6 text-red-600" aria-hidden /> Visit the hospital</h2>
                <p className="mt-3 leading-relaxed">{fullAddress}. Patients travelling from Pimple Saudagar, Wakad, Kalewadi, Pimpri or Chinchwad can use the map on our Contact page for directions. Please confirm doctor availability before travelling.</p>
              </div>
              <Link href="/contact" className="btn btn-blue">Get directions</Link>
            </Reveal>
          </section>

          <section id="faq">
            <Reveal><h2 className="text-3xl">Diabetes FAQs</h2></Reveal>
            <div className="mt-8"><Faq items={DIABETES_FAQ} /></div>
          </section>

          <section>
            <Reveal><h2 className="text-2xl">Diabetes health articles</h2></Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {posts.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="card card-hover p-5 font-bold text-ink">{p.title}<span className="mt-1 block text-sm font-normal">{p.excerpt}</span></Link>)}
            </div>
            <Link href="/blog" className="btn btn-ghost mt-6">All health articles</Link>
          </section>

          <EmergencyNotice />
          <p className="text-sm">{MEDICAL_DISCLAIMER_SHORT} This page does not provide individual diagnosis or treatment advice.</p>
        </div>
      </div>
    </>
  );
}
