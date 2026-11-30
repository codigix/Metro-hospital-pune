"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Doctor } from "@/lib/doctors";
import { DoctorCard } from "./Cards";

export function DoctorsExplorer({ doctors }: { doctors: Doctor[] }) {
  const cats = useMemo(() => ["All", ...Array.from(new Set(doctors.map((d) => d.deptLabel)))], [doctors]);
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const list = doctors.filter((d) => (cat === "All" || d.deptLabel === cat) && (d.name + d.deptLabel + d.qualification).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="flex flex-col gap-5">
        <label className="relative block w-full max-w-sm">
          <span className="sr-only">Search doctors</span>
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search"
            className="w-full rounded-full border border-line bg-white py-3 pl-11 pr-4 text-ink outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15" />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by department">
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all ${c === cat ? "border-transparent bg-gradient-to-r from-blue-600 to-navy-800 text-white shadow-md" : "border-line bg-white text-ink hover:border-blue-500 hover:text-blue-600"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((d) => (
            <motion.div key={d.name} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.25 }}>
              <DoctorCard d={d} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
