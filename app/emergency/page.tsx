import { IMG } from "@/lib/images";
import { Activity, AlertTriangle, Brain, Droplet, HeartPulse, Phone, ShieldAlert, Wind, Zap } from "lucide-react";
import Link from "next/link";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { meta } from "@/lib/meta";
import { SITE } from "@/lib/site";

export const metadata = meta(
  "Emergency and Critical Care Information",
  "Find emergency warning signs and critical-care information for Metro Multi Speciality Hospital, Rahatani.",
  "/emergency"
);

const signs = [
  { i: HeartPulse, t: "Severe chest pain or pressure", d: "Especially with breathlessness, sweating or fainting" },
  { i: Brain, t: "Possible stroke signs", d: "Sudden facial droop, arm weakness, speech difficulty, loss of balance or sudden vision change" },
  { i: Wind, t: "Severe difficulty breathing", d: "" },
  { i: Zap, t: "Loss of consciousness or seizure", d: "Or sudden severe confusion" },
  { i: Droplet, t: "Major injury or heavy bleeding", d: "Uncontrolled bleeding or suspected serious fracture" },
  { i: ShieldAlert, t: "Severe allergic reaction", d: "Breathing difficulty or swelling of the tongue or throat" },
  { i: Activity, t: "Severe dehydration", d: "Persistent vomiting with altered alertness" },
];

export default function Emergency() {
  return (
    <>
      <PageHero image={IMG.theatre} eyebrow="Emergency" title="Emergency and Critical Care Information" intro="Medical emergencies need prompt assessment. Know the warning signs and act without delay." crumbs={[{ name: "Emergency" }]}>
        <div className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-white p-4 text-ink">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-red-600 text-white"><Phone className="h-6 w-6" aria-hidden /></span>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-red-600">Hospital emergency contact</p>
            {SITE.emergencyPhone ? <a href={`tel:${SITE.emergencyPhone}`} className="text-2xl font-extrabold">{SITE.emergencyPhone}</a> : <p className="font-bold">Emergency number to be published after verification</p>}
          </div>
        </div>
      </PageHero>

      <section className="container-x py-20">
        <Reveal><h2 className="text-3xl">When to seek emergency help</h2></Reveal>
        <Stagger className="mt-10 grid gap-4 md:grid-cols-2">
          {signs.map((s) => (
            <Item key={s.t}>
              <div className="card flex gap-4 border-red-600/15 p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-red-50 text-red-600"><s.i className="h-6 w-6" aria-hidden /></span>
                <div><h3 className="text-lg">{s.t}</h3>{s.d && <p className="mt-1">{s.d}</p>}</div>
              </div>
            </Item>
          ))}
        </Stagger>
        <p className="mt-6 flex gap-2 rounded-xl bg-red-50 p-4 font-semibold text-red-700"><AlertTriangle className="h-5 w-5 shrink-0" aria-hidden /> This list is not exhaustive. In an emergency, contact local emergency services or attend the nearest appropriate emergency department.</p>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal className="card p-8">
            <h2 className="text-2xl">Intensive Care Unit</h2>
            <p className="mt-3 leading-relaxed">The hospital lists a {SITE.facts.icuBeds}-bed ICU with monitoring equipment. ICU admission criteria, family communication, visiting policy and the services available are explained by the critical-care team.</p>
          </Reveal>
          <Reveal delay={0.1} className="card p-8">
            <h2 className="text-2xl">Reaching the hospital</h2>
            <p className="mt-3 leading-relaxed">Emergency access and ambulance arrangements are confirmed by the hospital. No response time or treatment outcome is promised through this website.</p>
            <Link href="/contact" className="btn btn-blue mt-5">Directions &amp; contact</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
