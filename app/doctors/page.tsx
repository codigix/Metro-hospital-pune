import { DoctorsExplorer } from "@/components/Explorers";
import { PageHero } from "@/components/PageHero";
import { DOCTORS_PAGE } from "@/lib/content";
import { DOCTORS } from "@/lib/doctors";
import { IMG } from "@/lib/images";
import { meta } from "@/lib/meta";

export const metadata = meta(DOCTORS_PAGE.title, DOCTORS_PAGE.description, "/doctors");

export default function Doctors() {
  return (
    <>
      <PageHero image={IMG.doctor} title={DOCTORS_PAGE.h1} crumbs={[{ name: "Our Doctors" }]} />
      <section className="container-x py-16">
        <h2 className="text-2xl">{DOCTORS_PAGE.introH}</h2>
        <p className="mt-3 mb-10 max-w-3xl text-lg leading-relaxed">{DOCTORS_PAGE.intro}</p>
        <DoctorsExplorer doctors={DOCTORS} />
      </section>
    </>
  );
}
