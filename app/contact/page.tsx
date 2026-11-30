import { Clock, ExternalLink, Mail, MapPin, Phone, Siren } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { breadcrumbLd, JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { meta } from "@/lib/meta";
import { fullAddress, mapsEmbed, mapsLink, SITE } from "@/lib/site";

export const metadata = meta(
  "Contact Metro Multi Speciality Hospital | Rahatani, PCMC",
  "Find the address, directions and contact information for Metro Multi Speciality Hospital, Godambe Chowk, Rahatani, Pimpri-Chinchwad.",
  "/contact"
);

export default function Contact() {
  const rows = [
    { i: MapPin, l: "Address", v: fullAddress },
    { i: Phone, l: "Reception / appointments", v: SITE.phone ?? "Number to be updated", href: SITE.phone ? `tel:${SITE.phone}` : undefined },
    { i: Siren, l: "Emergency contact", v: SITE.emergencyPhone ?? "Number to be updated", href: SITE.emergencyPhone ? `tel:${SITE.emergencyPhone}` : undefined },
    { i: Mail, l: "Email", v: SITE.email ?? "Email to be updated", href: SITE.email ? `mailto:${SITE.email}` : undefined },
    { i: Clock, l: "OPD hours", v: SITE.hours.opd ?? "Please confirm department timings before travelling" },
  ];
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(SITE.url, [{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]),
          { "@context": "https://schema.org", "@type": "ContactPage", name: "Contact Metro Multi Speciality Hospital" },
        ]}
      />
      <PageHero eyebrow="Contact" title="Contact Metro Multi Speciality Hospital" intro="For doctor availability, consultation schedules, diagnostic services and facilities, contact the hospital. Please confirm department timings before travelling." crumbs={[{ name: "Contact" }]} />
      <section className="container-x grid gap-10 py-16 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <ul className="space-y-4">
            {rows.map((r) => (
              <li key={r.l} className="card flex gap-4 p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-navy-800 text-white"><r.i className="h-5 w-5" aria-hidden /></span>
                <div><p className="text-xs font-bold uppercase tracking-widest text-red-600">{r.l}</p>
                  {r.href ? <a href={r.href} className="font-bold text-ink hover:text-blue-600">{r.v}</a> : <p className="font-semibold text-ink">{r.v}</p>}</div>
              </li>
            ))}
          </ul>
          <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-blue mt-6">Open in Google Maps <ExternalLink className="h-4 w-4" aria-hidden /></a>
        </Reveal>
        <Reveal delay={0.1}><ContactForm /></Reveal>
      </section>
      <section className="container-x pb-8">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-line shadow-xl">
            <iframe title="Map: Metro Multi Speciality Hospital, Godambe Chowk, Rahatani" src={mapsEmbed} className="h-[26rem] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
