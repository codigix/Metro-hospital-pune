import { Clock, Mail, MapPin, Phone, Siren } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DISCLAIMER } from "@/lib/content";
import { DEPARTMENTS } from "@/lib/departments";
import { fullAddress, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-navy-950 text-sky-200/80">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
        <div>
          <div className="inline-block rounded-2xl bg-white p-3">
            <Image src="/images/logo.png" alt="Metro Multi Speciality Hospital & I.C.U." width={787} height={214} className="h-11 w-auto" />
          </div>
          <Link href="/emergency" className="mt-6 inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700">
            <Siren className="h-4 w-4" aria-hidden /> Emergency and Critical Care
          </Link>
        </div>

        <nav aria-label="Departments">
          <h2 className="text-sm uppercase tracking-widest text-white">Medical departments</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {DEPARTMENTS.slice(0, 9).map((d) => (
              <li key={d.slug}><Link href={`/services/${d.slug}`} className="transition-colors hover:text-white">{d.name}</Link></li>
            ))}
            <li><Link href="/services" className="font-semibold text-sky-400 hover:text-white">Medical Services →</Link></li>
          </ul>
        </nav>

        <nav aria-label="Quick links">
          <h2 className="text-sm uppercase tracking-widest text-white">Quick links</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["About Us", "/about"], ["Our Doctors", "/doctors"], ["Hospital Facilities", "/facilities"], ["Diagnostic Services", "/diagnostics"],
              ["Patient Information", "/patient-information"], ["Insurance and Cashless Facilities", "/insurance"], ["Blog", "/blog"], ["Contact Us", "/contact"],
            ].map(([l, h]) => (
              <li key={h}><Link href={h} className="transition-colors hover:text-white">{l}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm uppercase tracking-widest text-white">Hospital address</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden /><address className="not-italic">{fullAddress}</address></li>
            {SITE.phone && <li className="flex gap-3"><Phone className="h-4 w-4 shrink-0 text-sky-400" aria-hidden /><a href={`tel:${SITE.phone}`}>{SITE.phone}</a></li>}
            {SITE.email && <li className="flex gap-3"><Mail className="h-4 w-4 shrink-0 text-sky-400" aria-hidden /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>}
            {SITE.hours.opd && <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden /><span>{SITE.hours.opd}</span></li>}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x space-y-3 py-6 text-xs leading-relaxed">
          <p>{DISCLAIMER}</p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p>© 2026 {SITE.name}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms of Use</Link></li>
              <li><Link href="/medical-disclaimer" className="hover:text-white">Medical Disclaimer</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
