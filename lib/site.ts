/**
 * Central site configuration.
 * Anything marked TODO(verify) comes from the content draft and MUST be
 * confirmed by hospital management before the site goes live.
 */
export const SITE = {
  name: "Metro Multi Speciality Hospital & I.C.U.",
  shortName: "Metro Multi Speciality Hospital",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.metrosuperspecialityhospital.com",
  tagline: "Healthcare services across multiple medical specialties",
  address: {
    // TODO(verify): the existing website shows two address formats ("Sr. No. 42/2").
    line1: "2nd Floor, GK Dwarka Sai Commercial Building",
    line2: "Godambe Chowk, Rahatani",
    city: "Pimpri-Chinchwad",
    state: "Maharashtra",
    pin: "411017",
  },
  // TODO(verify): insert real numbers / email. Left null so nothing unverified is published.
  phone: null as string | null,
  emergencyPhone: null as string | null,
  email: null as string | null,
  hours: {
    opd: null as string | null, // e.g. "Mon–Sat, 9 am – 8 pm"
    emergency: null as string | null,
    pharmacy: null as string | null,
    diagnostics: null as string | null,
  },
  // TODO(verify): figures from the existing website.
  facts: {
    beds: 40,
    icuBeds: 9,
    specialties: 17,
  },
};

export const fullAddress = `${SITE.address.line1}, ${SITE.address.line2}, ${SITE.address.city}, ${SITE.address.state} – ${SITE.address.pin}`;

export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  "Godambe Chowk, Rahatani, Pimpri-Chinchwad, Maharashtra 411017"
)}&output=embed`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Metro Multi Speciality Hospital Godambe Chowk Rahatani Pimpri-Chinchwad"
)}`;

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Medical Services", href: "/services", mega: true },
  { label: "Diabetes Care", href: "/services/diabetology" },
  { label: "Our Doctors", href: "/doctors" },
  { label: "Hospital Facilities", href: "/facilities" },
  {
    label: "Patients",
    href: "/patient-information",
    children: [
      { label: "Patient Information", href: "/patient-information" },
      { label: "Diagnostic Services", href: "/diagnostics" },
      { label: "Insurance and Cashless Facilities", href: "/insurance" },
      { label: "Emergency and Critical Care", href: "/emergency" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
] as const;