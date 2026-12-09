import localFont from "next/font/local";

/**
 * Typography stack, self-hosted for deterministic builds and zero
 * third-party font requests (privacy + no layout shift from remote CSS).
 *
 * Display  : Plus Jakarta Sans 600 / 700 / 800  (editorial version, `/`)
 * Alt      : Barlow            500 / 600 / 700  (cinematic version, `/baykar`)
 * Body/UI  : Inter             400 / 500 / 600
 * Specs    : JetBrains Mono    400 / 500
 *
 * Every version shares one body face so copy metrics never shift between them;
 * only the display face changes.
 */

export const inter = localFont({
  src: [
    { path: "../fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"],
  adjustFontFallback: false,
  preload: true,
});

export const display = localFont({
  src: [
    { path: "../fonts/plus-jakarta-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/plus-jakarta-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/plus-jakarta-sans-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-display-face",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
  adjustFontFallback: false,
  preload: true,
});

/**
 * Instrument-panel display face for the `/atlas` version. Inter Tight has the
 * tighter apertures and higher x-height of a technical readout while staying
 * legible at 10px uppercase, which that version leans on heavily.
 */
export const displayAtlas = localFont({
  src: [
    { path: "../fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-display-atlas",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "Arial", "sans-serif"],
  adjustFontFallback: false,
  preload: false,
});

/**
 * Cinematic display face for the `/baykar` version. Barlow is a grotesque with
 * a slightly condensed set width — it carries uppercase micro-labels and very
 * large numerals without the editorial warmth of Plus Jakarta Sans.
 */
export const displayCinematic = localFont({
  src: [
    { path: "../fonts/barlow-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/barlow-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/barlow-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-display-cinematic",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "Arial", "sans-serif"],
  adjustFontFallback: false,
  preload: true,
});

export const mono = localFont({
  src: [
    { path: "../fonts/jetbrains-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono-face",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
  adjustFontFallback: false,
  preload: true,
});

/** Editorial version: `/` and the primary routes. */
export const fontVariables = `${inter.variable} ${display.variable} ${mono.variable}`;

/** Cinematic version: `/baykar` and its sub-routes. */
export const cinematicFontVariables = `${inter.variable} ${displayCinematic.variable} ${mono.variable}`;

/** Instrumented version: `/atlas` and its sub-routes. */
export const atlasFontVariables = `${inter.variable} ${displayAtlas.variable} ${mono.variable}`;
