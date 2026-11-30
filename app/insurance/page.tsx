import { IMG } from "@/lib/images";
import { CheckCircle2, FileText, Info } from "lucide-react";
import { Item, Reveal, Stagger } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { meta } from "@/lib/meta";

export const metadata = meta(
  "Insurance and Cashless Hospitalisation Information",
  "Find information about insurance documentation, cashless requests and billing processes at Metro Multi Speciality Hospital.",
  "/insurance"
);

const info = [
  "Current insurer and TPA names, with last-updated date (provided by the insurance desk)",
  "Whether cashless processing is available for planned and emergency admissions",
  "Documents commonly requested by the insurer",
  "Pre-authorisation process and the role of the hospital insurance desk",
  "Approval is subject to insurer policy terms and authorisation",
  "How to obtain an estimate and understand non-payable items",
  "Contact number and operating hours of the insurance desk",
];

export default function Insurance() {
  return (
    <>
      <PageHero image={IMG.reception} eyebrow="Billing" title="Insurance and Cashless Information" intro="Guidance on documentation, pre-authorisation and billing. Please speak to the hospital's insurance desk for current empanelment." crumbs={[{ name: "Insurance" }]} />
      <section className="container-x grid gap-10 py-20 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Reveal><h2 className="text-3xl">What you should know</h2></Reveal>
          <Stagger className="mt-8 space-y-3" gap={0.05}>
            {info.map((x) => <Item key={x}><div className="card flex gap-3 p-5"><CheckCircle2 className="h-5 w-5 shrink-0 text-blue-600" aria-hidden />{x}</div></Item>)}
          </Stagger>
        </div>
        <Reveal delay={0.1}>
          <div className="card sticky top-28 bg-gradient-to-br from-navy-900 to-blue-600 p-8 text-white">
            <FileText className="h-8 w-8 text-sky-200" aria-hidden />
            <h2 className="mt-4 text-2xl !text-white">Please note</h2>
            <p className="mt-3 flex gap-2 text-sky-100"><Info className="mt-1 h-4 w-4 shrink-0" aria-hidden />Cashless approval, reimbursement and coverage are not promised. Final decisions are made under the applicable insurance policy and insurer/TPA authorisation.</p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
