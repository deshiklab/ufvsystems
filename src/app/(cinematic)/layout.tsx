import type { Metadata, Viewport } from "next";
// One stylesheet for both versions: it carries the tool utilities, the editorial
// token set, and the scoped `.theme-cinematic` override this version applies.
import "../(editorial)/globals.css";
import { cinematicFontVariables } from "@/lib/fonts";
import { BaykarNav } from "@/components/baykar/layout/BaykarNav";
import { BaykarFooter } from "@/components/baykar/layout/BaykarFooter";
import { getSiteConfig } from "@/lib/cmsClient";

/**
 * Cinematic version — `/baykar`
 * ---------------------------------------------------------------------------
 * A second presentation of the same content, styled after the dark, image-led
 * corporate language of Baykar: near-black canvas, bone-white type, uppercase
 * micro-labels, very large numerals and full-bleed photography.
 *
 * The two versions live in sibling route groups, `(editorial)` and
 * `(cinematic)`, so each supplies its own root shell — different font stack,
 * navigation and colour theme — while sharing `cmsClient`, the data layer,
 * types and form pipeline.
 */

export const metadata: Metadata = {
  // Alternate presentation, not a competing page for search
  robots: { index: false, follow: true },
  title: {
    default: "UFV Systems — Cinematic Edition",
    template: "%s | UFV Systems (Cinematic)",
  },
  description:
    "Alternate presentation of the UFV Systems site: unmanned aircraft, autonomy and aviation services from Bangladesh.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0b0d",
  colorScheme: "dark",
};

const NAV = [
  { label: "Platforms", href: "/baykar/platforms" },
  { label: "Configure", href: "/baykar/configure" },
  { label: "Capabilities", href: "/baykar/capabilities" },
  { label: "Academy & MRO", href: "/baykar/academy" },
  { label: "Partners", href: "/baykar/partners" },
  { label: "Compliance", href: "/baykar/compliance" },
  { label: "About", href: "/baykar/about" },
];

export default async function CinematicLayout({ children }: { children: React.ReactNode }) {
  const config = await getSiteConfig();

  const nav = NAV.map((item) =>
    item.label === "Platforms"
      ? {
          ...item,
          links: [
            { label: "Multi-Rotor", href: "/baykar/platforms" },
            { label: "VTOL & Fixed-Wing", href: "/baykar/platforms" },
            { label: "Agricultural UAVs", href: "/baykar/platforms" },
            { label: "Payloads & GCS", href: "/baykar/platforms" },
          ],
        }
      : item,
  );

  return (
    <html lang="en" className={cinematicFontVariables}>
      <body className="theme-cinematic flex min-h-dvh flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:bg-white focus:px-4 focus:py-2.5 focus:text-[12px] focus:font-semibold focus:tracking-[0.14em] focus:text-[#0a0b0d] focus:uppercase"
        >
          Skip to content
        </a>
        <BaykarNav nav={nav} ticker={config.ticker} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <BaykarFooter config={config} />
      </body>
    </html>
  );
}
