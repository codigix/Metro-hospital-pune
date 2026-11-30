import { Activity, AlertTriangle, Brain, Droplet, HeartPulse, ShieldAlert, Wind, Zap } from "lucide-react";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { EMERGENCY } from "@/lib/content";
import { IMG } from "@/lib/images";
import { meta } from "@/lib/meta";

export const metadata = meta(EMERGENCY.title, EMERGENCY.description, "/emergency");

const icons = [HeartPulse, Brain, Wind, Zap, Droplet, ShieldAlert, Activity];

export default function Emergency() {
  return (
    <>
      <PageHero image={IMG.theatre} title={EMERGENCY.h1} crumbs={[{ name: "Emergency and Critical Care" }]} />
      <section className="container-x py-16">
        <Reveal><p className="max-w-3xl text-lg leading-relaxed">{EMERGENCY.intro}</p></Reveal>
        <Reveal><h2 className="mt-12 text-3xl">{EMERGENCY.signsH}</h2></Reveal>
        <Stagger className="mt-8 grid gap-4 md:grid-cols-2">
          {EMERGENCY.signs.map((s, i) => {
            const Icon = icons[i];
            return (
              <Item key={s}>
                <div className="card flex h-full items-center gap-4 border-red-600/15 p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-red-50 text-red-600"><Icon className="h-6 w-6" aria-hidden /></span>
                  <p className="font-semibold text-ink">{s}</p>
                </div>
              </Item>
            );
          })}
        </Stagger>
        <p className="mt-6 flex gap-2 rounded-xl bg-red-50 p-4 font-semibold text-red-700"><AlertTriangle className="h-5 w-5 shrink-0" aria-hidden />{EMERGENCY.closing}</p>

        <Reveal className="card mt-14 p-8">
          <h2 className="text-2xl">{EMERGENCY.icuH}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed">{EMERGENCY.icu}</p>
        </Reveal>
      </section>
    </>
  );
}
