"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Post } from "@/lib/blog";
import { initials, type Doctor } from "@/lib/doctors";
import { DoctorCard } from "./Cards";

function Chips({ items, value, onChange, label }: { items: string[]; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {items.map((c) => (
        <button key={c} type="button" aria-pressed={c === value} onClick={() => onChange(c)}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all ${c === value ? "border-transparent bg-gradient-to-r from-blue-600 to-navy-800 text-white shadow-md" : "border-line bg-white text-ink hover:border-blue-500 hover:text-blue-600"}`}>
          {c}
        </button>
      ))}
    </div>
  );
}

function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="relative block w-full max-w-sm">
      <span className="sr-only">{placeholder}</span>
      <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2" aria-hidden />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full rounded-full border border-line bg-white py-3 pl-11 pr-4 text-ink outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15" />
    </label>
  );
}

export function DoctorsExplorer({ doctors }: { doctors: Doctor[] }) {
  const cats = useMemo(() => ["All", ...Array.from(new Set(doctors.map((d) => d.deptLabel)))], [doctors]);
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const list = doctors.filter((d) => (cat === "All" || d.deptLabel === cat) && (d.name + d.deptLabel + d.qualification).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="flex flex-col gap-5">
        <SearchBox value={q} onChange={setQ} placeholder="Search by name or specialty" />
        <Chips items={cats} value={cat} onChange={setCat} label="Filter by department" />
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
      {list.length === 0 && <p className="mt-10 text-center">No doctors match your search.</p>}
    </>
  );
}

export function BlogExplorer({ posts, categories }: { posts: Post[]; categories: string[] }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const list = posts.filter((p) => (cat === "All" || p.category === cat) && (p.title + p.excerpt).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="flex flex-col gap-5">
        <SearchBox value={q} onChange={setQ} placeholder="Search articles" />
        <Chips items={categories} value={cat} onChange={setCat} label="Filter by category" />
      </div>
      <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.25 }}>
              <Link href={`/blog/${p.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                <div className="relative h-32 bg-gradient-to-br from-navy-800 to-blue-500">
                  <div aria-hidden className="grid-bg absolute inset-0 opacity-40" style={{ filter: "invert(1)" }} />
                  <span className="absolute bottom-4 left-5 rounded-full bg-white px-3 py-1 text-xs font-bold text-blue-600">{p.category}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-lg">{p.title}</h2>
                  <p className="mt-2 flex-1 text-[15px]">{p.excerpt}</p>
                  <span className="mt-4 flex items-center justify-between text-sm">
                    <span>{p.minutes} min read</span>
                    <span className="inline-flex items-center gap-1 font-bold text-red-600">Read <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && <p className="mt-10 text-center">No articles match your search.</p>}
    </>
  );
}

export { initials };
