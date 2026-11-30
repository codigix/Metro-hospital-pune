import { AlertTriangle, ArrowRight, BookOpen, CalendarDays, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { breadcrumbLd, JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion";
import { getPost, POSTS } from "@/lib/blog";
import { meta } from "@/lib/meta";
import { MEDICAL_DISCLAIMER_SHORT, SITE } from "@/lib/site";

export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return { ...meta(p.title, p.excerpt, `/blog/${p.slug}`), openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.published } };
}

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function Post({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const related = POSTS.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 3);
  const dept = p.category === "Diabetes" ? "/services/diabetology" : `/services/${p.category.toLowerCase().replace(/ /g, "-")}`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(SITE.url, [{ name: "Home", href: "/" }, { name: "Health Articles", href: "/blog" }, { name: p.title, href: `/blog/${p.slug}` }]),
          {
            "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.excerpt, datePublished: p.published,
            author: { "@type": "Organization", name: SITE.name }, publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/images/logo.png` } },
            mainEntityOfPage: `${SITE.url}/blog/${p.slug}`,
          },
        ]}
      />
      <PageHero eyebrow={p.category} title={p.title} intro={p.excerpt} crumbs={[{ name: "Health Articles", href: "/blog" }, { name: p.title }]}>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-sky-100">
          <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4" aria-hidden />Published {fmt(p.published)}</span>
          <span className="flex items-center gap-2"><Clock className="h-4 w-4" aria-hidden />{p.minutes} min read</span>
        </p>
      </PageHero>

      <article className="container-x grid gap-12 py-14 lg:grid-cols-[1fr_20rem]">
        <div className="prose-med max-w-3xl">
          {p.sections.map((s) => (
            <Reveal key={s.h} y={16}>
              <h2>{s.h}</h2>
              {s.p?.map((t, i) => <p key={i}>{t}</p>)}
              {s.ul && <ul>{s.ul.map((u) => <li key={u}>{u}</li>)}</ul>}
            </Reveal>
          ))}
          {p.urgent && (
            <div className="my-8 rounded-2xl border border-red-600/25 bg-red-50 p-6 text-red-700">
              <h2 className="!mt-0 flex items-center gap-2 !text-xl !text-red-700"><AlertTriangle className="h-5 w-5" aria-hidden /> Warning signs that need urgent assessment</h2>
              <ul>{p.urgent.map((u) => <li key={u}>{u}</li>)}</ul>
            </div>
          )}
          <h2 className="flex items-center gap-2"><BookOpen className="h-5 w-5 text-blue-600" aria-hidden /> References</h2>
          <ul>{p.sources.map((s) => <li key={s}>{s}</li>)}</ul>
          <div className="mt-8 rounded-2xl bg-mist p-5 text-sm">
            <p className="!mb-1 font-bold text-ink">Educational disclaimer</p>
            <p className="!mb-0">{MEDICAL_DISCLAIMER_SHORT}</p>
            <p className="!mb-0 mt-2 text-xs">Author: {SITE.shortName} editorial team. Medical review: pending – to be completed by a qualified reviewer before publication.</p>
          </div>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="card bg-gradient-to-br from-navy-900 to-blue-600 p-7 text-white">
            <h2 className="text-xl !text-white">Talk to a specialist</h2>
            <p className="mt-2 text-sm text-sky-100">Have questions about {p.category.toLowerCase()}? Request a consultation at our Rahatani hospital.</p>
            <Link href={dept} className="btn btn-light mt-4 w-full !py-2.5">View department</Link>
            <Link href="/contact" className="btn btn-primary mt-3 w-full !py-2.5">Request appointment</Link>
          </div>
          {related.length > 0 && (
            <div className="card p-6">
              <h3 className="text-base">Related articles</h3>
              <ul className="mt-3 space-y-1">{related.map((r) => <li key={r.slug}><Link href={`/blog/${r.slug}`} className="flex items-start justify-between gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-ink hover:bg-mist hover:text-blue-600">{r.title}<ArrowRight className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /></Link></li>)}</ul>
            </div>
          )}
        </aside>
      </article>
    </>
  );
}
