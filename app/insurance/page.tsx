import { CheckCircle2 } from "lucide-react";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { INSURANCE } from "@/lib/content";
import { IMG } from "@/lib/images";
import { meta } from "@/lib/meta";

export const metadata = meta(INSURANCE.title, INSURANCE.description, "/insurance");

export default function Insurance() {
  return (
    <>
      <PageHero image={IMG.reception} title={INSURANCE.h1} crumbs={[{ name: "Insurance and Cashless Facilities" }]} />
      <section className="container-x max-w-4xl py-16">
        <Reveal><p className="text-lg leading-relaxed">{INSURANCE.intro}</p></Reveal>
        <Reveal><h2 className="mt-12 text-3xl">{INSURANCE.listH}</h2></Reveal>
        <Stagger className="mt-8 space-y-3" gap={0.05}>
          {INSURANCE.list.map((x) => <Item key={x}><div className="card flex gap-3 p-5"><CheckCircle2 className="h-5 w-5 shrink-0 text-blue-600" aria-hidden />{x}</div></Item>)}
        </Stagger>
        <Reveal className="mt-8 rounded-2xl bg-navy-900 p-6 text-sky-100"><p className="leading-relaxed">{INSURANCE.closing}</p></Reveal>
      </section>
    </>
  );
}
