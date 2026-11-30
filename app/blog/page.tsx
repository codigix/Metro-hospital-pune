import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { BLOG } from "@/lib/content";
import { ARTICLES } from "@/lib/diabetes";
import { IMG } from "@/lib/images";
import { meta } from "@/lib/meta";

export const metadata = meta(BLOG.title, BLOG.description, "/blog");

export default function Blog() {
  return (
    <>
      <PageHero image={IMG.care} title={BLOG.h1} intro={BLOG.paras[0]} crumbs={[{ name: "Blog" }]} />
      <section className="container-x py-16">
        <Reveal><p className="max-w-3xl text-lg leading-relaxed">{BLOG.paras[1]}</p></Reveal>

        <h2 className="mt-14 text-3xl">{BLOG.clusterH}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed">{BLOG.cluster}</p>
        <Stagger className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3" gap={0.04}>
          {ARTICLES.map((a, i) => (
            <Item key={a.slug}>
              <Link href={`/blog/${a.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                <div className="relative h-32 overflow-hidden">
                  <Image src={IMG.medicines} alt="" fill sizes="400px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
                  <span className="absolute bottom-3 left-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-blue-600">{i + 1}</span>
                </div>
                <div className="flex flex-1 items-start justify-between gap-3 p-5">
                  <h3 className="text-lg">{a.title}</h3>
                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-red-600 transition-transform group-hover:translate-x-1" aria-hidden />
                </div>
              </Link>
            </Item>
          ))}
        </Stagger>

        <h2 className="mt-20 text-3xl">{BLOG.categoriesH}</h2>
        <div className="mt-8 overflow-hidden rounded-2xl border border-line">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-mist text-ink"><tr><th scope="col" className="p-4 font-extrabold">Category</th><th scope="col" className="p-4 font-extrabold">Suggested article titles</th></tr></thead>
            <tbody>
              {BLOG.categories.map((c) => (
                <tr key={c.c} className="border-t border-line align-top">
                  <th scope="row" className="p-4 font-bold text-ink"><Link href={`/services/${c.dept}`} className="hover:text-blue-600">{c.c}</Link></th>
                  <td className="p-4 leading-relaxed">{c.t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
