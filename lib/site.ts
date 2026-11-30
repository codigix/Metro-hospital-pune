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
  { label: "About", href: "/about" },
  { label: "Departments", href: "/services", mega: true },
  { label: "Diabetes Care", href: "/services/diabetology" },
  { label: "Doctors", href: "/doctors" },
  { label: "Facilities", href: "/facilities" },
  {
    label: "Patients",
    href: "/patient-information",
    children: [
      { label: "Patient Information", href: "/patient-information", desc: "Visits, admission, discharge, rights" },
      { label: "Diagnostic Services", href: "/diagnostics", desc: "X-ray, USG, ECG, 2D Echo, TMT, lab" },
      { label: "Insurance & Cashless", href: "/insurance", desc: "Documentation and billing guidance" },
      { label: "Emergency & Critical Care", href: "/emergency", desc: "Warning signs and ICU information" },
    ],
  },
  { label: "Health Articles", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const MEDICAL_DISCLAIMER_SHORT =
  "This information is for general education and does not replace consultation, diagnosis or treatment by a qualified healthcare professional. In an emergency, seek urgent medical help.";
