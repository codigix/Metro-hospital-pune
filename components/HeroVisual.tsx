"use client";

import { motion } from "framer-motion";
import { Activity, BedDouble, HeartPulse } from "lucide-react";
import Image from "next/image";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

/** Photo-led hero composition. Photos are placeholders – swap for real hospital photography. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[34rem] pb-8 pl-6 pr-2 pt-4 lg:pl-10">
      <div aria-hidden className="absolute right-0 top-0 h-[88%] w-[88%] rounded-[2.5rem] rounded-tr-[7rem] bg-gradient-to-br from-navy-800 to-blue-500" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative ml-4 mt-4 aspect-[4/5] overflow-hidden rounded-[2.5rem] rounded-tr-[7rem] shadow-2xl shadow-navy-900/30"
      >
        <Image src={IMG.doctor} alt="Doctor wearing a stethoscope" fill priority sizes="(min-width:1024px) 520px, 90vw" className="object-cover object-top" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.7 }}
        className="absolute -bottom-0 left-0 h-40 w-40 overflow-hidden rounded-3xl border-[6px] border-white shadow-xl sm:h-48 sm:w-48"
      >
        <Image src={IMG.consult} alt="Doctor speaking with a patient" fill sizes="200px" className="object-cover" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-0 top-[18%] flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl"
      >
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-red-50 text-red-600"><HeartPulse className="h-5 w-5" /></span>
        <span><span className="block text-lg font-extrabold leading-none text-ink">{SITE.facts.icuBeds}-bed ICU</span><span className="text-xs font-semibold">Critical care unit</span></span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-6 right-2 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl"
      >
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-mist text-blue-600"><BedDouble className="h-5 w-5" /></span>
        <span><span className="block text-lg font-extrabold leading-none text-ink">{SITE.facts.beds} beds</span><span className="text-xs font-semibold">Inpatient care</span></span>
      </motion.div>

      <span className="absolute left-12 top-10 hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink shadow-lg sm:flex">
        <Activity className="h-4 w-4 text-red-600" aria-hidden /> {SITE.facts.specialties} specialties
      </span>
    </div>
  );
}
