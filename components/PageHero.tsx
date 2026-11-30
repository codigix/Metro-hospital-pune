import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { IMG } from "@/lib/images";

export function PageHero({
  eyebrow, title, intro, crumbs, image = IMG.reception, children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  crumbs: { name: string; href?: string }[];
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-900/55" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-red-600 via-blue-500 to-sky-400" />
      <div className="container-x py-14 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1 text-[13px] text-sky-200">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            {crumbs.map((c) => (
              <li key={c.name} className="flex items-center gap-1">
                <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
                {c.href ? <Link href={c.href} className="hover:text-white">{c.name}</Link> : <span aria-current="page" className="text-white">{c.name}</span>}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="mb-3 text-xs font-extrabold uppercase tracking-[.16em] text-sky-400">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl !text-white sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sky-100/90">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow, title, intro, center,
}: { eyebrow?: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</p>}
      <h2 className="mt-3 text-3xl sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed">{intro}</p>}
    </div>
  );
}
