"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DEPARTMENTS } from "@/lib/departments";
import { DeptIcon } from "./DeptIcon";

const CONCERNS: { label: string; dept: string }[] = [
  { label: "High blood sugar / diabetes", dept: "diabetology" },
  { label: "Fever, weakness, infections", dept: "general-medicine" },
  { label: "Chest discomfort, palpitations", dept: "cardiology" },
  { label: "Headache, seizures, numbness", dept: "neurology" },
  { label: "Kidney tests, swelling", dept: "nephrology" },
  { label: "Joint pain, injury, fracture", dept: "orthopaedics" },
  { label: "Women's health, pregnancy", dept: "gynaecology" },
  { label: "Hernia, gallbladder, lumps", dept: "general-surgery" },
  { label: "Ear, nose, throat problems", dept: "ent" },
  { label: "Cough, wheezing, breathlessness", dept: "pulmonology" },
  { label: "Urinary problems, stones", dept: "urology" },
  { label: "Child health, growth, fever", dept: "paediatrics" },
];

export function SymptomFinder() {
  const [sel, setSel] = useState(CONCERNS[0]);
  const dept = DEPARTMENTS.find((d) => d.slug === sel.dept)!;
  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-line bg-white shadow-xl shadow-navy-900/5 lg:grid-cols-[1.5fr_1fr]">
      <div className="p-6 sm:p-8">
        <p className="mb-4 font-bold text-ink">What would you like help with?</p>
        <div className="grid gap-2.5 sm:grid-cols-2" role="group" aria-label="Health concerns">
          {CONCERNS.map((c) => {
            const on = c.label === sel.label;
            const d = DEPARTMENTS.find((x) => x.slug === c.dept)!;
            return (
              <button
                key={c.label}
                type="button"
                aria-pressed={on}
                onClick={() => setSel(c)}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all ${
                  on ? "border-blue-600 bg-mist text-navy-800 shadow-sm" : "border-line bg-white text-ink hover:border-sky-400"
                }`}
              >
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${on ? "bg-blue-600 text-white" : "bg-cloud text-blue-600"}`}>
                  <DeptIcon name={d.icon} className="h-[18px] w-[18px]" />
                </span>
                {c.label}
              </button>
            );
          })}
        </div>
        <p className="mt-5 flex gap-2 text-[13px] leading-relaxed">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden />
          This only suggests a department to start with. It is not a diagnosis. For sudden or severe symptoms, seek emergency care.
        </p>
      </div>
      <div className="relative flex flex-col justify-center bg-navy-900 p-7 text-white sm:p-9" aria-live="polite">
        <div aria-hidden className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-blue-600/40 blur-2xl" />
        <AnimatePresence mode="wait">
          <motion.div key={dept.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.22 }} className="relative">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-red-600"><DeptIcon name={dept.icon} className="h-7 w-7" /></span>
            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-sky-300">Suggested department</p>
            <h3 className="mt-1 text-2xl !text-white">{dept.name}</h3>
            <p className="mt-3 text-sky-100">{dept.summary}</p>
            <Link href={`/services/${dept.slug}`} className="btn btn-light mt-6 !py-2.5">View department <ArrowRight className="h-4 w-4" /></Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
