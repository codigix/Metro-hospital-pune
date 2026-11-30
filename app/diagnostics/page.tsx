import { Activity, Footprints, HeartPulse, ScanLine, TestTube2, Waves } from "lucide-react";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { DIAGNOSTICS, HOME } from "@/lib/content";
import { IMG } from "@/lib/images";
import { meta } from "@/lib/meta";

export const metadata = meta(
  "Diagnostic Services | Metro Multi Speciality Hospital, Rahatani",
  HOME.diagnostic.slice(0, 160),
  "/diagnostics"
);

const icons = [ScanLine, Waves, Activity, HeartPulse, Footprints, TestTube2];

export default function Diagnostics() {
  return (
    <>
      <PageHero image={IMG.xray} title={HOME.diagnosticH} crumbs={[{ name: "Diagnostic Services" }]} />
      <section className="container-x py-16">
        <Reveal><p className="max-w-3xl text-lg leading-relaxed">{HOME.diagnostic}</p></Reveal>
        <Reveal><h2 className="mt-14 text-3xl">{DIAGNOSTICS.h1}</h2></Reveal>
        <Stagger className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DIAGNOSTICS.items.map((t, i) => {
            const Icon = icons[i];
            return (
              <Item key={t.t}>
                <div className="card card-hover h-full p-7">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-navy-800 text-white"><Icon className="h-7 w-7" aria-hidden /></span>
                  <h3 className="mt-5 text-xl">{t.t}</h3><p className="mt-2 leading-relaxed">{t.d}</p>
                </div>
              </Item>
            );
          })}
        </Stagger>
      </section>
    </>
  );
}
