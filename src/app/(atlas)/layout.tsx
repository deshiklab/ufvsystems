import type { Metadata, Viewport } from "next";
// One stylesheet for all three versions: tool utilities, the editorial token
// set, and the scoped `.theme-atlas` / `.theme-cinematic` overrides.
import "../(editorial)/globals.css";
import { atlasFontVariables } from "@/lib/fonts";
import { AtlasNav } from "@/components/atlas/layout/AtlasNav";
import { AtlasFooter } from "@/components/atlas/layout/AtlasFooter";
import { MotionProvider, ScrollProgress } from "@/components/atlas/motion/Motion";
import { getSiteConfig } from "@/lib/cmsClient";

/**
 * Atlas version — `/atlas`
 * ---------------------------------------------------------------------------
 * The third presentation: an instrumented dark interface with cyan accents,
 * engineering grids, vector diagrams and a thirteen-step drone customiser.
 *
 * Sibling of `(editorial)` and `(cinematic)` so it owns its root shell. Content
 * still comes from the shared `cmsClient`; only the presentation differs.
 */

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: {
    default: "UFV Systems — Atlas Edition",
    template: "%s | UFV Systems (Atlas)",
  },
  description:
    "Configure, price and specify an unmanned aircraft system: range, payload, batteries, comms, rotors, sensors, certifications and spares in one instrumented workflow.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#06080c",
  colorScheme: "dark",
};

const NAV = [
  { label: "Platforms", href: "/atlas/platforms" },
  { label: "Customiser", href: "/atlas/customizer" },
  { label: "Capabilities", href: "/atlas/capabilities" },
  { label: "Academy & MRO", href: "/atlas/academy" },
  { label: "Partners", href: "/atlas/partners" },
  { label: "Compliance", href: "/atlas/compliance" },
  { label: "About", href: "/atlas/about" },
];

export default async function AtlasLayout({ children }: { children: React.ReactNode }) {
  const config = await getSiteConfig();

  return (
    <html lang="en" className={atlasFontVariables}>
      <body className="theme-atlas flex min-h-dvh flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:bg-cobalt focus:px-4 focus:py-2.5 focus:text-[12px] focus:font-semibold focus:tracking-[0.14em] focus:text-[#06080c] focus:uppercase"
        >
          Skip to content
        </a>
        <MotionProvider>
          <ScrollProgress />
          <AtlasNav nav={NAV} ticker={config.ticker} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <AtlasFooter config={config} />
        </MotionProvider>
      </body>
    </html>
  );
}
