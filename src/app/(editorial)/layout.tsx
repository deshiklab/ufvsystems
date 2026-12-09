import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getSiteConfig } from "@/lib/cmsClient";

export const metadata: Metadata = {
  metadataBase: new URL("https://ufvsystems.com"),
  title: {
    default: "UFV Systems — UAV R&D, Manufacturing, DaaS & Autonomous Systems | Bangladesh",
    template: "%s | UFV Systems",
  },
  description:
    "UFV Systems designs, assembles and exports unmanned aerial vehicles from Bangladesh — multi-rotor and VTOL platforms, CBU/SKD/CKD supply, Drone-as-a-Service, AI/UTM software, certified MRO and pilot training.",
  applicationName: "UFV Systems",
  keywords: [
    "UAV manufacturer Bangladesh",
    "drone assembly SKD CKD",
    "VTOL survey drone",
    "agricultural spraying drone",
    "drone as a service Bangladesh",
    "CAAB drone compliance",
    "MRO drone service",
    "unmanned traffic management",
  ],
  authors: [{ name: "UFV Systems Limited" }],
  creator: "UFV Systems Limited",
  publisher: "UFV Systems Limited",
  category: "Aerospace Engineering",
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "UFV Systems",
    title: "UFV Systems — Engineering unmanned aircraft in Bangladesh for the world",
    description:
      "Indigenous UAV design, CBU/SKD/CKD manufacturing, Drone-as-a-Service operations, autonomy software and certified MRO from Dhaka and Gazipur.",
    url: "https://ufvsystems.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "UFV Systems — UAV engineering, manufacturing and operations",
    description:
      "Bangladesh's unmanned systems enterprise: airframes, autonomy, DaaS and MRO.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" },
  ],
  colorScheme: "light",
};

/** JSON-LD: organization identity for search engines. */
async function OrganizationSchema() {
  const config = await getSiteConfig();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: config.legalName,
    alternateName: config.shortName,
    url: "https://ufvsystems.com",
    description: config.positioningStatement,
    foundingDate: String(config.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: config.offices[0]?.addressLines.join(", "),
      addressLocality: "Dhaka",
      addressCountry: "BD",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: config.contact.phonePrimary,
        contactType: "sales",
        email: config.contact.salesEmail,
        areaServed: "BD",
        availableLanguage: ["en", "bn"],
      },
    ],
    sameAs: config.social.map((s) => s.href),
  };

  return (
    <script
      type="application/ld+json"
      // Content is a locally-typed literal, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <OrganizationSchema />
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
