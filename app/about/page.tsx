import { ClipboardCheck, FileCheck2, FileSearch, HeartHandshake, Repeat, Stethoscope } from "lucide-react";
import Image from "next/image";
import { Faq } from "@/components/Faq";
import { faqLd, JsonLd } from "@/components/JsonLd";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { ABOUT } from "@/lib/content";
import { IMG } from "@/lib/images";
import { meta } from "@/lib/meta";

export const metadata = meta(ABOUT.title, ABOUT.description, "/about");

const icons = [HeartHandshake, Stethoscope, ClipboardCheck, FileSearch, FileCheck2, Repeat];

export default function About() {
  return (
    <>
      <JsonLd data={faqLd(ABOUT.faq)} />
      <PageHero image={IMG.reception} title={ABOUT.h1} crumbs={[{ name: "About Us" }]} />

      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2">
        <Reveal className="prose-med text-lg">
          {ABOUT.paras.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
        <Reveal x={24}>
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] rounded-tl-[6rem]"><Image src={IMG.ward} alt="" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" /></div>
        </Reveal>
      </section>

      <section className="bg-cloud py-20">
        <div className="container-x">
          <Reveal><h2 className="text-3xl">{ABOUT.approachH}</h2></Reveal>
          <Stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ABOUT.approach.map((s, i) => {
              const Icon = icons[i];
              return (
                <Item key={s.t}>
                  <div className="card card-hover h-full p-7">
                    <div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-navy-800 text-white"><Icon className="h-6 w-6" aria-hidden /></span><span className="text-4xl font-extrabold text-mist">0{i + 1}</span></div>
                    <h3 className="mt-5 text-xl">{s.t}</h3><p className="mt-2 leading-relaxed">{s.d}</p>
                  </div>
                </Item>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="container-x grid gap-10 py-20 lg:grid-cols-3">
        {[[ABOUT.specialtiesH, ABOUT.specialties], [ABOUT.infraH, ABOUT.infra], [ABOUT.qualityH, ABOUT.quality]].map(([h, t]) => (
          <Reveal key={h} className="card p-7"><h2 className="text-2xl">{h}</h2><p className="mt-3 leading-relaxed">{t}</p></Reveal>
        ))}
      </section>

      <section className="bg-cloud py-20">
        <div className="container-x max-w-3xl">
          <Reveal><h2 className="text-3xl">About page FAQ</h2></Reveal>
          <div className="mt-8"><Faq items={ABOUT.faq} /></div>
        </div>
      </section>
    </>
  );
}
