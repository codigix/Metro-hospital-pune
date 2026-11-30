import { Ambulance, BedDouble, Dumbbell, HeartPulse, Microscope, Pill, Siren, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { FACILITIES } from "@/lib/content";
import { IMG } from "@/lib/images";
import { meta } from "@/lib/meta";

export const metadata = meta(FACILITIES.title, FACILITIES.description, "/facilities");

const icons: Record<string, LucideIcon> = { bed: BedDouble, heart: HeartPulse, siren: Siren, micro: Microscope, pill: Pill, ambulance: Ambulance, dumbbell: Dumbbell };
const grad = ["from-blue-600 to-navy-800", "from-red-600 to-red-700", "from-navy-800 to-navy-950", "from-sky-400 to-blue-600", "from-blue-600 to-sky-400", "from-red-600 to-navy-800", "from-navy-700 to-blue-500"];

export default function Facilities() {
  return (
    <>
      <PageHero image={IMG.ward} title={FACILITIES.h1} crumbs={[{ name: "Hospital Facilities" }]} />
      <section className="container-x py-16">
        <Reveal><p className="max-w-3xl text-lg leading-relaxed">{FACILITIES.intro}</p></Reveal>
        <Stagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.items.map((f, i) => {
            const Icon = icons[f.icon];
            const img = f.img ? IMG[f.img as keyof typeof IMG] : undefined;
            return (
              <Item key={f.t}>
                <div className="card card-hover h-full overflow-hidden">
                  <div className={`relative grid h-44 place-items-center overflow-hidden bg-gradient-to-br ${grad[i]}`}>
                    {img ? <Image src={img} alt="" fill sizes="400px" className="object-cover" /> : <Icon className="h-14 w-14 text-white" aria-hidden />}
                  </div>
                  <div className="p-7"><h2 className="text-xl">{f.t}</h2><p className="mt-2 leading-relaxed">{f.d}</p></div>
                </div>
              </Item>
            );
          })}
        </Stagger>
      </section>
    </>
  );
}
