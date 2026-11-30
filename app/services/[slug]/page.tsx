import { CalendarCheck, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DoctorCard } from "@/components/Cards";
import { DeptIcon } from "@/components/DeptIcon";
import { breadcrumbLd, JsonLd } from "@/components/JsonLd";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { BLOG } from "@/lib/content";
import { DEPARTMENTS, getDepartment } from "@/lib/departments";
import { DOCTORS } from "@/lib/doctors";
import { IMG } from "@/lib/images";
import { meta } from "@/lib/meta";
import { fullAddress, SITE } from "@/lib/site";

export function generateStaticParams() {
  return DEPARTMENTS.filter((d) => d.slug !== "diabetology").map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDepartment(slug);
  if (!d) return {};
  return meta(`${d.name} | Metro Multi Speciality Hospital, Rahatani`, (d.home ?? d.text).slice(0, 160), `/services/${d.slug}`);
}

export default async function Department({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const d = getDepartment(slug);
  if (!d) notFound();
  const docs = DOCTORS.filter((x) => x.dept === d.slug);
  const cat = BLOG.categories.find((c) => c.dept === d.slug);
  const topics = cat ? cat.t.split("; ") : [];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(SITE.url, [{ name: "Home", href: "/" }, { name: "Medical Services", href: "/services" }, { name: d.name, href: `/services/${d.slug}` }]),
          { "@context": "https://schema.org", "@type": "MedicalWebPage", name: d.name, description: d.text, about: { "@type": "MedicalSpecialty", name: d.name } },
        ]}
      />
      <PageHero image={IMG.consult} title={d.name} intro={d.home} crumbs={[{ name: "Medical Services", href: "/services" }, { name: d.name }]}>
        <div className="mt-8"><Link href="/contact" className="btn btn-primary"><CalendarCheck className="h-4 w-4" aria-hidden /> Contact Us</Link></div>
      </PageHero>

      <div className="container-x max-w-4xl space-y-14 py-16">
        <Reveal>
          <div className="flex items-start gap-5">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-navy-800 text-white shadow-lg"><DeptIcon name={d.icon} className="h-8 w-8" /></span>
            <div><h2 className="text-2xl">What the specialty covers</h2><p className="mt-3 text-lg leading-relaxed">{d.text}</p></div>
          </div>
        </Reveal>

        {docs.length > 0 && (
          <Reveal>
            <h2 className="mb-5 text-2xl">Relevant doctors</h2>
            <Stagger className="grid gap-5 sm:grid-cols-2">{docs.map((x) => <Item key={x.name}><DoctorCard d={x} /></Item>)}</Stagger>
          </Reveal>
        )}

        {topics.length > 0 && (
          <Reveal>
            <h2 className="mb-4 text-2xl">Related health education articles</h2>
            <ul className="prose-med">{topics.map((t) => <li key={t}>{t}</li>)}</ul>
          </Reveal>
        )}

        <Reveal>
          <div className="card flex flex-wrap items-center justify-between gap-5 bg-mist p-7">
            <div className="flex gap-4"><MapPin className="mt-1 h-6 w-6 shrink-0 text-red-600" aria-hidden /><div><h2 className="text-xl">Hospital contact and location details</h2><p className="mt-2">{fullAddress}</p></div></div>
            <Link href="/contact" className="btn btn-blue">Contact Us</Link>
          </div>
        </Reveal>
      </div>
    </>
  );
}
