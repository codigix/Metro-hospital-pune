"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Droplets, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { D } from "@/lib/diabetes";
import { IMG } from "@/lib/images";

// All text is taken verbatim from the diabetes content in the PDF.
const SLIDES = [
  {
    img: IMG.medicines,
    title: "Diabetes Care and Diabetology Services in Pimpri-Chinchwad",
    text: "Diabetes is a long-term metabolic condition in which blood glucose levels remain higher than the normal range.",
    chips: [D.type1.h!, D.type2.h!, D.gestational.h!, D.prediabetes.h!, D.children.h!],
    cta: { label: "Diabetology", href: "/services/diabetology" },
    cta2: { label: "Diabetes FAQs", href: "/services/diabetology#faq" },
  },
  {
    img: IMG.consult,
    title: D.symptoms.h!,
    text: D.symptoms.lead!,
    chips: D.symptoms.list!.slice(0, 6),
    cta: { label: "Symptoms", href: "/services/diabetology#symptoms" },
    cta2: { label: D.when.h!, href: "/services/diabetology#when" },
  },
  {
    img: IMG.radiology,
    title: D.diagnosisIntro.h!,
    text: D.diagnosisIntro.p![0],
    chips: [D.fasting.h!, D.postmeal.h!, D.hba1c.h!, D.ogtt.h!, D.otherTests.h!],
    cta: { label: "HbA1c", href: "/services/diabetology#diagnosis" },
    cta2: { label: D.monitoring.h!, href: "/services/diabetology#monitoring" },
  },
];

export function DiabetesBanner() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 7000);
    return () => clearInterval(t);
  }, [playing]);
  const s = SLIDES[i];
  const go = (n: number) => setI((n + SLIDES.length) % SLIDES.length);

  return (
    <section aria-roledescription="carousel" aria-label="Diabetes care" className="relative isolate overflow-hidden bg-navy-950 text-white">
      <AnimatePresence mode="sync">
        <motion.div key={i} className="absolute inset-0 -z-20" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1 }}>
          <Image src={s.img} alt="" fill priority={i === 0} sizes="100vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-900/50" />
      <div aria-hidden className="absolute -right-24 top-10 -z-10 h-80 w-80 rounded-full bg-red-600/25 blur-3xl" />

      <div className="container-x relative grid min-h-[30rem] items-center gap-10 py-16 lg:grid-cols-[1.25fr_1fr] lg:py-20" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-1.5 text-sm font-bold"><Droplets className="h-4 w-4" aria-hidden /> Diabetology</span>
            <p className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{s.title}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-sky-100">{s.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={s.cta.href} className="btn btn-primary">{s.cta.label} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link href={s.cta2.href} className="btn btn-light">{s.cta2.label}</Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.ul key={i} initial="hidden" animate="show" exit={{ opacity: 0 }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } } }} className="grid gap-2.5 rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur">
            {s.chips.map((c) => (
              <motion.li key={c} variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0 } }} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 font-semibold">
                <span className="h-2 w-2 shrink-0 rounded-full bg-red-600" aria-hidden />{c}
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>

      <div className="container-x relative flex items-center justify-between pb-6">
        <div className="flex items-center gap-2" role="tablist" aria-label="Banner slides">
          {SLIDES.map((_, n) => (
            <button key={n} role="tab" aria-selected={n === i} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={`h-2.5 rounded-full transition-all ${n === i ? "w-9 bg-red-600" : "w-2.5 bg-white/40 hover:bg-white/70"}`} />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button aria-label="Previous slide" onClick={() => go(i - 1)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"><ChevronLeft className="h-5 w-5" /></button>
          <button aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying((v) => !v)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20">{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
          <button aria-label="Next slide" onClick={() => go(i + 1)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>
    </section>
  );
}
