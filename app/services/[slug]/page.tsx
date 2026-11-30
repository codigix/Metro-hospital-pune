import { AlertTriangle, ArrowRight, CalendarCheck, CheckCircle2, ClipboardList, FlaskConical, HeartPulse, Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DoctorCard, EmergencyNotice } from "@/components/Cards";
import { DeptIcon } from "@/components/DeptIcon";
import { breadcrumbLd, JsonLd } from "@/components/JsonLd";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { DEPARTMENTS, getDepartment } from "@/lib/departments";
import { DOCTORS } from "@/lib/doctors";
import { meta } from "@/lib/meta";
import { POSTS } from "@/lib/blog";
import { fullAddress, SITE } from "@/lib/site";

export function generateStaticParams() {
  return DEPARTMENTS.filter((d) => d.slug !== "diabetology").map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDepartment(slug);
  if (!d) return {};
  return meta(`${d.name} | Metro Multi Speciality Hospital, Rahatani`, `${d.summary} Metro Multi Speciality Hospital, Rahatani, Pimpri-Chinchwad.`.slice(0, 200), `/services/${d.slug}`);
}

export default async function Department({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const d = getDepartment(slug);
  if (!d) notFound();
  const docs = DOCTORS.filter((x) => x.dept === d.slug);
  const posts = POSTS.filter((p) => p.category.toLowerCase().replace(/ /g, "-") === d.slug || p.category.toLowerCase() === d.name.toLowerCase()).slice(0, 3);
  const others = DEPARTMENTS.filter((x) => x.slug !== d.slug && x.slug !== "diabetology").slice(0, 6);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(SITE.url, [{ name: "Home", href: "/" }, { name: "Departments", href: "/services" }, { name: d.name, href: `/services/${d.slug}` }]),
          { "@context": "https://schema.org", "@type": "MedicalWebPage", name: d.name, description: d.summary, about: { "@type": "MedicalSpecialty", name: d.name } },
        ]}
      />
      <PageHero eyebrow="Department" title={d.name} intro={d.summary} crumbs={[{ name: "Departments", href: "/services" }, { name: d.name }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary"><CalendarCheck className="h-4 w-4" aria-hidden /> Request appointment</Link>
          <Link href="/doctors" className="btn btn-light">Our doctors</Link>
        </div>
      </PageHero>

      <div className="container-x grid gap-10 py-16 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-12">
          <Reveal>
            <div className="flex items-start gap-5">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-navy-800 text-white shadow-lg"><DeptIcon name={d.icon} className="h-8 w-8" /></span>
              <div className="prose-med"><h2 className="!mt-0">What {d.name} covers</h2><p>{d.covers}</p></div>
            </div>
            {d.confirm && (
              <p className="mt-5 flex gap-2 rounded-xl bg-mist p-4 text-sm"><Info className="h-4 w-4 shrink-0 text-blue-600" aria-hidden />Please confirm current availability of this department with reception before visiting.</p>
            )}
          </Reveal>

          <Reveal>
            <h2 className="mb-5 text-2xl">Conditions and symptoms that may be evaluated</h2>
            <Stagger className="grid gap-3 sm:grid-cols-2" gap={0.05}>
              {d.conditions.map((c) => (
                <Item key={c}><div className="card flex items-center gap-3 p-4"><CheckCircle2 className="h-5 w-5 shrink-0 text-sky-400" aria-hidden /><span className="font-semibold text-ink">{c}</span></div></Item>
              ))}
            </Stagger>
          </Reveal>

          <Reveal className="grid gap-5 md:grid-cols-2">
            <div className="card p-7"><ClipboardList className="h-7 w-7 text-blue-600" aria-hidden /><h3 className="mt-4 text-xl">How assessment is carried out</h3><p className="mt-2 leading-relaxed">{d.assessment}</p></div>
            <div className="card p-7"><FlaskConical className="h-7 w-7 text-blue-600" aria-hidden /><h3 className="mt-4 text-xl">Common investigations</h3>
              <ul className="prose-med mt-2">{d.tests.map((t) => <li key={t}>{t}</li>)}</ul>
              <p className="text-xs">Not all tests suit every patient. Your clinician decides what is appropriate.</p></div>
          </Reveal>

          <Reveal>
            <div className="card p-7"><HeartPulse className="h-7 w-7 text-blue-600" aria-hidden /><h3 className="mt-4 text-xl">General treatment approaches</h3><p className="mt-2 leading-relaxed">{d.treatment} Outcomes vary between individuals and cannot be guaranteed.</p></div>
          </Reveal>

          <Reveal>
            <div className="rounded-2xl border border-red-600/25 bg-red-50 p-7">
              <h3 className="flex items-center gap-2 text-xl text-red-700"><AlertTriangle className="h-6 w-6" aria-hidden /> When urgent assessment may be needed</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">{d.urgent.map((u) => <li key={u} className="flex gap-2 font-semibold text-red-700"><span aria-hidden>•</span>{u}</li>)}</ul>
              <p className="mt-4 text-sm text-red-700">This list is not exhaustive. In an emergency, contact local emergency services or go to the nearest emergency department.</p>
            </div>
          </Reveal>

          {docs.length > 0 && (
            <Reveal>
              <h2 className="mb-5 text-2xl">Doctors</h2>
              <div className="grid gap-5 sm:grid-cols-2">{docs.map((x) => <DoctorCard key={x.name} d={x} />)}</div>
            </Reveal>
          )}

          {posts.length > 0 && (
            <Reveal>
              <h2 className="mb-5 text-2xl">Related health articles</h2>
              <div className="grid gap-4">{posts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="card card-hover flex items-center justify-between gap-4 p-5"><span className="font-bold text-ink">{p.title}</span><ArrowRight className="h-5 w-5 shrink-0 text-red-600" aria-hidden /></Link>
              ))}</div>
            </Reveal>
          )}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="card bg-gradient-to-br from-navy-900 to-blue-600 p-7 text-white">
            <h2 className="text-xl !text-white">Plan your visit</h2>
            <p className="mt-2 text-sm text-sky-100">{fullAddress}</p>
            <p className="mt-3 text-sm text-sky-100">{SITE.hours.opd ?? "Please confirm consultation timings with reception before visiting."}</p>
            <Link href="/contact" className="btn btn-primary mt-5 w-full">Request appointment</Link>
          </div>
          <EmergencyNotice compact />
          <div className="card p-6">
            <h3 className="text-base">Other departments</h3>
            <ul className="mt-3 space-y-1">{others.map((o) => <li key={o.slug}><Link className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-ink hover:bg-mist hover:text-blue-600" href={`/services/${o.slug}`}>{o.name}<ArrowRight className="h-4 w-4" aria-hidden /></Link></li>)}</ul>
          </div>
        </aside>
      </div>
    </>
  );
}
