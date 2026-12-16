"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, ChevronDown, MapPin, Menu, Phone, Siren, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { DEPARTMENTS } from "@/lib/departments";
import { NAV, SITE } from "@/lib/site";
import { DeptIcon } from "./DeptIcon";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMobile(false);
    setMenu(null);
  }
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <div className="hidden bg-navy-900 text-[13px] text-sky-200 md:block">
        <div className="container-x flex items-center justify-between py-2">
          <span className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" aria-hidden /> Godambe Chowk, Rahatani, Pimpri-Chinchwad – 411017
          </span>
          <span className="flex items-center gap-5">
            <Link href="/emergency" className="flex items-center gap-1.5 font-semibold text-white hover:text-sky-200">
              <Siren className="h-3.5 w-3.5 text-red-600" aria-hidden /> Emergency and Critical Care
            </Link>
            {SITE.phone && (
              <a href={`tel:${SITE.phone}`} className="flex items-center gap-1.5 hover:text-white">
                <Phone className="h-3.5 w-3.5" aria-hidden /> {SITE.phone}
              </a>
            )}
          </span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled ? "border-line bg-white/85 shadow-[0_8px_30px_-18px_rgba(20,22,90,.35)] backdrop-blur-xl" : "border-transparent bg-white"
        }`}
      >
        <div className="container-x flex items-center justify-between gap-4 py-3">
          <Link href="/" aria-label="Metro Multi Speciality Hospital & I.C.U. – home" className="shrink-0">
            <Image src="/images/logo.png" alt="Metro Multi Speciality Hospital & I.C.U." width={787} height={214} priority className="h-10 w-auto sm:h-12" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
            {NAV.map((item) => {
              const hasMenu = "mega" in item || "children" in item;
              if (!hasMenu)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`whitespace-nowrap rounded-full px-2.5 py-2 text-[13.5px] 2xl:px-3 2xl:text-[14px] font-semibold transition-colors ${
                      active(item.href) ? "bg-mist text-blue-600" : "text-ink hover:bg-mist hover:text-blue-600"
                    } ${item.href === "/services/diabetology" ? "text-red-600" : ""}`}
                  >
                    {item.label}
                  </Link>
                );
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setMenu(item.label)}
                  onMouseLeave={() => setMenu(null)}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={menu === item.label}
                    onClick={() => setMenu(menu === item.label ? null : item.label)}
                    onFocus={() => setMenu(item.label)}
                    className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[13.5px] 2xl:px-3 2xl:text-[14px] font-semibold transition-colors ${
                      menu === item.label ? "bg-mist text-blue-600" : "text-ink hover:bg-mist hover:text-blue-600"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className={`h-4 w-4 transition-transform ${menu === item.label ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {menu === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                        className={`absolute top-full pt-3 ${"mega" in item ? "-left-40 w-[46rem]" : "right-0 w-80"}`}
                      >
                        <div className="rounded-2xl border border-line bg-white p-3 shadow-2xl shadow-navy-900/15">
                          {"mega" in item ? (
                            <div className="grid grid-cols-2 gap-1">
                              {DEPARTMENTS.map((d) => (
                                <Link key={d.slug} href={`/services/${d.slug}`} className="group flex items-center gap-3 rounded-xl p-2.5 hover:bg-mist">
                                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-mist text-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                                    <DeptIcon name={d.icon} className="h-[18px] w-[18px]" />
                                  </span>
                                  <span className="text-sm font-semibold text-ink">{d.name}</span>
                                </Link>
                              ))}
                              <Link href="/services" className="col-span-2 mt-1 rounded-xl bg-navy-900 p-3 text-center text-sm font-bold text-white hover:bg-navy-800">
                                View all departments →
                              </Link>
                            </div>
                          ) : (
                            "children" in item &&
                            item.children.map((c) => (
                              <Link key={c.href} href={c.href} className="block rounded-xl p-3 hover:bg-mist">
                                <span className="block text-sm font-bold text-ink">{c.label}</span>
                                
                              </Link>
                            ))
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact" className="btn btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
              <CalendarCheck className="h-4 w-4" aria-hidden /> Book Appointment
            </Link>
            <button
              type="button"
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
              onClick={() => setMobile((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-full bg-mist text-navy-800 xl:hidden"
            >
              {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-x-0 bottom-0 top-[64px] z-40 overflow-y-auto bg-white p-5 sm:top-[72px] xl:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto max-w-xl space-y-1">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Medical Services", href: "/services" },
                { label: "Diabetes Care", href: "/services/diabetology" },
                { label: "Our Doctors", href: "/doctors" },
                { label: "Hospital Facilities", href: "/facilities" },
                { label: "Diagnostic Services", href: "/diagnostics" },
                { label: "Patient Information", href: "/patient-information" },
                { label: "Insurance and Cashless Facilities", href: "/insurance" },
                { label: "Emergency and Critical Care", href: "/emergency" },
                { label: "Blog", href: "/blog" },
                { label: "Contact Us", href: "/contact" },
              ].map((l, i) => (
                <motion.div key={l.href} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }}>
                  <Link
                    href={l.href}
                    className={`block rounded-xl px-4 py-3 text-lg font-bold ${active(l.href) && l.href !== "/" ? "bg-mist text-blue-600" : "text-ink"}`}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <Link href="/contact" className="btn btn-primary mt-4 w-full">
                <CalendarCheck className="h-4 w-4" /> Book Appointment
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
