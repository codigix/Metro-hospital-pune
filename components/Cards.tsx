import { ArrowUpRight, CalendarCheck, Siren } from "lucide-react";
import Link from "next/link";
import type { Department } from "@/lib/departments";
import { initials, type Doctor } from "@/lib/doctors";
import { DeptIcon } from "./DeptIcon";

export function DeptCard({ d }: { d: Department }) {
  return (
    <Link href={`/services/${d.slug}`} className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:bg-navy-800 hover:shadow-2xl hover:shadow-navy-900/30">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-mist text-blue-600 transition-colors group-hover:bg-red-600 group-hover:text-white">
        <DeptIcon name={d.icon} className="h-7 w-7" />
      </span>
      <h3 className="mt-5 text-xl transition-colors group-hover:text-white">{d.name}</h3>
      <p className="mt-2 line-clamp-3 flex-1 text-[15px] leading-relaxed transition-colors group-hover:text-sky-100">{d.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-red-600 transition-colors group-hover:text-white">
        Learn more <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}

export function DoctorCard({ d }: { d: Doctor }) {
  return (
    <article className="card card-hover group flex h-full flex-col p-6">
      <div className="flex items-center gap-4">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-xl font-extrabold text-white" aria-hidden>
          {initials(d.name)}
        </div>
        <div>
          <h3 className="text-lg">{d.name}</h3>
          <p className="text-sm font-semibold text-blue-600">{d.qualification}</p>
        </div>
      </div>
      <dl className="mt-5 space-y-2 text-sm">
        <div className="flex justify-between gap-3 border-b border-line pb-2"><dt>Department</dt><dd className="font-semibold text-ink">{d.deptLabel}</dd></div>
        <div className="flex justify-between gap-3"><dt>Timings</dt><dd className="text-right font-semibold text-ink">Confirm with reception</dd></div>
      </dl>
      <Link href="/contact" className="btn btn-ghost mt-5 !py-2.5 text-sm group-hover:border-blue-500">
        <CalendarCheck className="h-4 w-4" aria-hidden /> Request appointment
      </Link>
    </article>
  );
}

export function EmergencyNotice({ compact }: { compact?: boolean }) {
  return (
    <div role="note" className={`flex items-start gap-3 rounded-2xl border border-red-600/20 bg-red-50 ${compact ? "p-3 text-[13px]" : "p-4 text-sm"} text-red-700`}>
      <Siren className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
      <p>
        <strong>Medical emergency?</strong> This website and its forms are not monitored as an emergency service. Contact local emergency services or go to the nearest emergency department.
      </p>
    </div>
  );
}
