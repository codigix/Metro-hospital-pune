import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Providers, ScrollProgress } from "@/components/motion";
import { fullAddress, SITE } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Metro Multi Speciality Hospital | Medical Services in Rahatani, PCMC",
    template: "%s | Metro Multi Speciality Hospital",
  },
  description:
    "Find information about medical specialties, doctors, diagnostic services and patient facilities at Metro Multi Speciality Hospital, Rahatani, Pimpri-Chinchwad.",
  applicationName: SITE.shortName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.shortName,
    title: "Metro Multi Speciality Hospital | Rahatani, Pimpri-Chinchwad",
    description: "Medical departments, doctors, diagnostics and patient information in Rahatani, PCMC.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#14165a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Hospital",
            name: SITE.name,
            url: SITE.url,
            logo: `${SITE.url}/images/logo.png`,
            image: `${SITE.url}/images/logo.png`,
            address: {
              "@type": "PostalAddress",
              streetAddress: `${SITE.address.line1}, ${SITE.address.line2}`,
              addressLocality: "Rahatani, Pimpri-Chinchwad",
              addressRegion: SITE.address.state,
              postalCode: SITE.address.pin,
              addressCountry: "IN",
            },
            ...(SITE.phone ? { telephone: SITE.phone } : {}),
            description: `Multispeciality hospital at ${fullAddress}.`,
            medicalSpecialty: ["Endocrinology", "Cardiovascular", "Neurologic", "Nephrology", "Gynecologic", "Orthopedic", "Surgical", "Pediatric"],
          }}
        />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-blue-600">
          Skip to content
        </a>
        <Providers>
          <ScrollProgress />
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
