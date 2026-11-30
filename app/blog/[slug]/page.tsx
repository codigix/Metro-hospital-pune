import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { breadcrumbLd, JsonLd } from "@/components/JsonLd";
import { PassageBody } from "@/components/Passage";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion";
import { DISCLAIMER, LEGAL } from "@/lib/content";
import { ARTICLES, D, DIABETES_FAQ, getArticle } from "@/lib/diabetes";
import { IMG } from "@/lib/images";
import { meta } from "@/lib/meta";
import { SITE } from "@/lib/site";

export const generateStaticParams = () => ARTICLES.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const first = D[a.parts[0]];
  const desc = (first.p?.[0] ?? first.lead ?? a.title).slice(0, 155).trimEnd() + "…";
  return { ...meta(`${a.title} | Metro Multi Speciality Hospital`, desc, `/blog/${a.slug}`), openGraph: { type: "article", title: a.title, description: desc } };
}

export default async function Article({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const others = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 6);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(SITE.url, [{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: a.title, href: `/blog/${a.slug}` }]),
          { "@context": "https://schema.org", "@type": "Article", headline: a.title, author: { "@type": "Organization", name: SITE.name }, publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/images/logo.png` } }, mainEntityOfPage: `${SITE.url}/blog/${a.slug}` },
        ]}
      />
      <PageHero image={IMG.medicines} eyebrow="Diabetes" title={a.title} crumbs={[{ name: "Blog", href: "/blog" }, { name: a.title }]} />

      <article className="container-x grid gap-12 py-14 lg:grid-cols-[1fr_20rem]">
        <div className="max-w-3xl">
          {a.parts.map((k) => (
            <Reveal key={k} y={16}>
              {D[k].h && <h2 className="mt-10 text-2xl first:mt-0">{D[k].h}</h2>}
              <PassageBody x={D[k]} className="mt-3" />
            </Reveal>
          ))}
          {a.faq && (
            <div className="mt-10">
              <h2 className="text-2xl">Diabetes FAQs</h2>
              {a.faq.map((i) => (
                <div key={i} className="prose-med mt-4"><h3 className="!mt-0">{DIABETES_FAQ[i].q}</h3><p>{DIABETES_FAQ[i].a}</p></div>
              ))}
            </div>
          )}
          <div className="mt-12 rounded-2xl bg-mist p-6">
            <h2 className="text-lg">{LEGAL.disclaimerH}</h2>
            <p className="mt-2 text-sm leading-relaxed">{DISCLAIMER}</p>
          </div>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="card bg-gradient-to-br from-navy-900 to-blue-600 p-7 text-white">
            <h2 className="text-xl !text-white">Diabetes Care and Diabetology Services in Pimpri-Chinchwad</h2>
            <Link href="/services/diabetology" className="btn btn-light mt-5 w-full !py-2.5">Diabetology</Link>
            <Link href="/contact" className="btn btn-primary mt-3 w-full !py-2.5">Contact Us</Link>
          </div>
          <div className="card p-6">
            <h3 className="text-base">Health Education and Medical Information</h3>
            <ul className="mt-3 space-y-1">
              {others.map((r) => (
                <li key={r.slug}><Link href={`/blog/${r.slug}`} className="flex items-start justify-between gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-ink hover:bg-mist hover:text-blue-600">{r.title}<ArrowRight className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /></Link></li>
              ))}
            </ul>
          </div>
        </aside>
      </article>
    </>
  );
}
