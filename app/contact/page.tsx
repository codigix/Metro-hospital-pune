import { Clock, ExternalLink, Mail, MapPin, Phone, Pill, Siren, Stethoscope, Map } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { breadcrumbLd, JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { CONTACT } from "@/lib/content";
import { IMG } from "@/lib/images";
import { meta } from "@/lib/meta";
import { mapsEmbed, mapsLink, SITE } from "@/lib/site";

export const metadata = meta(CONTACT.title, CONTACT.description, "/contact");

export default function Contact() {
  // Values come from lib/site.ts; anything not yet verified stays null and is shown as pending.
  const values: (string | null)[] = [SITE.phone, SITE.emergencyPhone, SITE.email, SITE.hours.opd, SITE.hours.emergency, SITE.hours.pharmacy, SITE.hours.diagnostics, mapsLink];
  const icons = [Phone, Siren, Mail, Clock, Stethoscope, Pill, Clock, Map];
  return (
    <>
      <JsonLd data={[breadcrumbLd(SITE.url, [{ name: "Home", href: "/" }, { name: "Contact Us", href: "/contact" }]), { "@context": "https://schema.org", "@type": "ContactPage", name: CONTACT.h1 }]} />
      <PageHero image={IMG.reception} title={CONTACT.h1} intro={CONTACT.intro} crumbs={[{ name: "Contact Us" }]} />

      <section className="container-x grid gap-10 py-16 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <div className="card p-7">
            <h2 className="flex items-center gap-2 text-2xl"><MapPin className="h-6 w-6 text-red-600" aria-hidden />{CONTACT.addressH}</h2>
            <p className="mt-3 leading-relaxed">{CONTACT.address}</p>
            <p className="mt-3 leading-relaxed">{CONTACT.address2}</p>
          </div>
          <h2 className="mt-10 text-2xl">{CONTACT.infoH}</h2>
          <ul className="mt-4 space-y-3">
            {CONTACT.rows.map((label, i) => {
              const Icon = icons[i];
              const v = values[i];
              const isMap = i === 7;
              return (
                <li key={label} className="card flex items-center gap-4 p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mist text-blue-600"><Icon className="h-5 w-5" aria-hidden /></span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-widest text-red-600">{label}</p>
                    {isMap ? <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-ink hover:text-blue-600">Google Maps <ExternalLink className="h-3.5 w-3.5" aria-hidden /></a>
                      : v ? <p className="font-semibold text-ink">{v}</p> : <p className="font-semibold text-body">To be confirmed by the hospital</p>}
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mb-4 text-2xl">{CONTACT.formH}</h2>
          <ContactForm />
        </Reveal>
      </section>

      <section className="container-x pb-8">
        <Reveal>
          <h2 className="mb-3 text-2xl">{CONTACT.directionsH}</h2>
          <p className="mb-6 max-w-3xl leading-relaxed">{CONTACT.directions}</p>
          <div className="overflow-hidden rounded-3xl border border-line shadow-xl">
            <iframe title="Map: Metro Multi Speciality Hospital, Godambe Chowk, Rahatani" src={mapsEmbed} className="h-[26rem] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
