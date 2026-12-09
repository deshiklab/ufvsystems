import type { Metadata, Viewport } from "next";
// One stylesheet for all four versions: tokens, utilities and the scoped
// `.theme-cinematic` / `.theme-atlas` / `.theme-trace` overrides.
import "../(editorial)/globals.css";
import { cinematicFontVariables } from "@/lib/fonts";
import { TraceNav } from "@/components/trace/layout/TraceNav";
import { TraceFooter } from "@/components/trace/layout/TraceFooter";
import { MotionProvider, ScrollProgress } from "@/components/atlas/motion/Motion";
import { getSiteConfig } from "@/lib/cmsClient";

/**
 * Trace version — `/trace`
 * ---------------------------------------------------------------------------
 * The fourth presentation, and the second light one: a daylight blueprint.
 * Cool paper, navy ink, copper annotations, hairline construction lines and
 * dimensioned drawings instead of photography.
 *
 * It reuses the Atlas motion primitives (reveal, parallax, scroll progress)
 * because those are presentation-neutral; everything else — tokens, chrome,
 * diagrams, composition — is its own.
 */

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: {
    default: "UFV Systems — Trace Edition",
    template: "%s | UFV Systems (Trace)",
  },
  description:
    "A daylight blueprint of the UFV Systems programme: dimensioned airframe drawings, published specification schedules, procurement routes and clearance chain.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f6f9",
  colorScheme: "light",
};

const NAV = [
  { label: "Platforms", href: "/trace/platforms" },
  { label: "Capabilities", href: "/trace/capabilities" },
  { label: "Academy & MRO", href: "/trace/academy" },
  { label: "Partners", href: "/trace/partners" },
  { label: "Compliance", href: "/trace/compliance" },
  { label: "About", href: "/trace/about" },
  { label: "Contact", href: "/trace/contact" },
];

export default async function TraceLayout({ children }: { children: React.ReactNode }) {
  const config = await getSiteConfig();

  return (
    <html lang="en" className={cinematicFontVariables}>
      <body className="theme-trace flex min-h-dvh flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-[12px] focus:font-semibold focus:tracking-[0.14em] focus:text-white focus:uppercase"
        >
          Skip to content
        </a>
        <MotionProvider>
          <ScrollProgress />
          <TraceNav nav={NAV} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <TraceFooter config={config} />
        </MotionProvider>
      </body>
    </html>
  );
}
