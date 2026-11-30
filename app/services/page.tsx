import { DeptCard } from "@/components/Cards";
import { JsonLd } from "@/components/JsonLd";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { SERVICES } from "@/lib/content";
import { DEPARTMENTS } from "@/lib/departments";
import { IMG } from "@/lib/images";
import { meta } from "@/lib/meta";

export const metadata = meta(SERVICES.title, SERVICES.description, "/services");

export default function Services() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: DEPARTMENTS.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.name, url: `/services/${d.slug}` })),
        }}
      />
      <PageHero image={IMG.consult} title={SERVICES.h1} crumbs={[{ name: "Medical Services" }]} />
      <section className="container-x py-16">
        <Reveal>
          <h2 className="text-2xl">{SERVICES.introH}</h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed">{SERVICES.intro}</p>
        </Reveal>
        <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.04}>
          {DEPARTMENTS.map((d) => <Item key={d.slug}><DeptCard d={d} full /></Item>)}
        </Stagger>
      </section>
    </>
  );
}
