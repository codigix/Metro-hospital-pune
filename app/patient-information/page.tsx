import { BedDouble, CalendarCheck, ClipboardList, HeartHandshake, LogOut, Scale } from "lucide-react";
import { Item, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { PATIENT } from "@/lib/content";
import { IMG } from "@/lib/images";
import { meta } from "@/lib/meta";

export const metadata = meta(PATIENT.title, PATIENT.description, "/patient-information");

const icons = [ClipboardList, CalendarCheck, BedDouble, HeartHandshake, LogOut, Scale];

export default function PatientInfo() {
  return (
    <>
      <PageHero image={IMG.consult} title={PATIENT.h1} crumbs={[{ name: "Patient Information" }]} />
      <section className="container-x py-16">
        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PATIENT.items.map((b, i) => {
            const Icon = icons[i];
            return (
              <Item key={b.t}>
                <div className="card card-hover h-full p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-mist text-blue-600"><Icon className="h-6 w-6" aria-hidden /></span>
                  <h2 className="mt-5 text-xl">{b.t}</h2><p className="mt-2 leading-relaxed">{b.d}</p>
                </div>
              </Item>
            );
          })}
        </Stagger>
      </section>
    </>
  );
}
