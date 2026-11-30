import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/blog";
import { DEPARTMENTS } from "@/lib/departments";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const stat = ["", "/about", "/services", "/doctors", "/facilities", "/diagnostics", "/emergency", "/patient-information", "/insurance", "/blog", "/contact", "/privacy-policy", "/terms", "/medical-disclaimer"];
  const last = new Date("2026-11-30");
  return [
    ...stat.map((p) => ({ url: `${SITE.url}${p}`, lastModified: last, priority: p === "" ? 1 : 0.7 })),
    ...DEPARTMENTS.map((d) => ({ url: `${SITE.url}/services/${d.slug}`, lastModified: last, priority: d.slug === "diabetology" ? 0.95 : 0.8 })),
    ...POSTS.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: new Date(p.published), priority: 0.6 })),
  ];
}
