import { IMG } from "@/lib/images";
import Link from "next/link";
import { DeptCard } from "@/components/Cards";
import { JsonLd } from "@/components/JsonLd";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { DEPARTMENTS } from "@/lib/departments";
import { meta } from "@/lib/meta";

export const metadata = meta(
  "Medical Departments and Services",
  "Explore medical and surgical specialties at Metro Multi Speciality Hospital, Rahatani, Pimpri-Chinchwad. Confirm department availability and consultation details with the hospital.",
  "/services"
);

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
      <PageHero
        image={IMG.consult}
        eyebrow="Services"
        title="Medical Departments and Services"
        intro="Medical conditions can affect different organs and systems. Each department page explains the type of concerns that may be assessed. These pages are educational and not a substitute for diagnosis."
        crumbs={[{ name: "Departments" }]}
      />
      <section className="container-x py-20">
        <Reveal>
          <Link href="/services/diabetology" className="group relative mb-8 block overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 to-blue-600 p-8 text-white sm:p-12">
            <div aria-hidden className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-red-600/30 blur-3xl" />
            <p className="relative text-xs font-extrabold uppercase tracking-[.16em] text-sky-200">Priority specialty</p>
            <h2 className="relative mt-2 text-3xl !text-white sm:text-4xl">Diabetology &amp; Diabetes Care</h2>
            <p className="relative mt-3 max-w-2xl text-sky-100">Our most detailed guide: types of diabetes, symptoms, HbA1c, monitoring, medicines, complications and FAQs.</p>
            <span className="relative mt-6 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-bold text-navy-800 transition-transform group-hover:translate-x-1">Open the diabetes guide →</span>
          </Link>
        </Reveal>
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.05}>
          {DEPARTMENTS.filter((d) => d.slug !== "diabetology").map((d) => <Item key={d.slug}><DeptCard d={d} /></Item>)}
        </Stagger>
        <p className="mt-10 rounded-2xl bg-mist p-5 text-sm">Some listed specialties (Pulmonology, Urology, Spine Surgery, Physiotherapy, Plastic Surgery, Onco Surgery, Infectious Diseases and Paediatrics) should be confirmed with reception for current availability before you visit.</p>
      </section>
    </>
  );
}
