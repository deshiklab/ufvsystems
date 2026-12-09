import type { MediaAsset } from "@/types/cms";

/**
 * Locally generated airframe photography.
 *
 * These are the manufacturer's own product and field images — studio renders of
 * every airframe on the pale apron, plus the in-service frames. They replace the
 * generic stock previously used for platform imagery, so a datasheet page never
 * illustrates one aircraft with a photograph of a different one.
 *
 * Files live in `public/media/platforms/`. Paths are returned with the
 * deployment base path applied, because `next/image` only prefixes URLs it
 * generates for the optimiser — not a literal `src` string.
 */
const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

/** Resolve a file in `public/` to a URL that survives the GitHub Pages sub-path. */
export function mediaUrl(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${base}${path}`;
}

/** Build a MediaAsset from a file under `public/media/`. */
function asset(
  file: string,
  alt: string,
  width = 1536,
  height = 1024,
  credit = "UFV Systems — product photography",
): MediaAsset {
  return { url: mediaUrl(`/media/${file}`), alt, width, height, credit };
}

/* -------------------------------------------------------------------------- */
/*  Airframes — studio "apron" shots, one per platform                        */
/* -------------------------------------------------------------------------- */

export const airframeMedia = {
  ag25: asset(
    "platforms/ufv-ag25-pro.jpg",
    "UFV-AG25 Pro agricultural sprayer on the apron, showing its folding carbon-fibre arms, twin 25-litre translucent spray tanks, nozzle rails and terrain radar pod",
  ),
  v15: asset(
    "platforms/ufv-v15-surveyor.jpg",
    "UFV-V15 Surveyor VTOL survey aircraft on a ground dolly, showing its high-aspect-ratio wing, four lift rotors on booms and single pusher propeller",
  ),
  m8: asset(
    "platforms/ufv-m8-inspector.jpg",
    "UFV-M8 Inspector weather-sealed inspection quadcopter on the apron, with its stabilised thermal and zoom gimbal deployed beneath the nose",
  ),
  r4: asset(
    "platforms/ufv-r4-rapid-response.jpg",
    "UFV-R4 Rapid Response in folded transport configuration, with a spare battery pack and folded propeller laid out beside it",
  ),
  h30: asset(
    "platforms/ufv-h30-heavy-lift.jpg",
    "UFV-H30 Heavy Lift six-rotor logistics aircraft with a composite cargo crate clamped in its belly bay",
  ),
  v15s: asset(
    "platforms/ufv-v15s-sentinel.jpg",
    "UFV-V15S Sentinel long-endurance VTOL with its EO/IR turret and twin blade antennas visible on the forward fuselage",
   1536,
   1024,
  ),
  s1: asset(
    "platforms/ufv-s1-multispectral.jpg",
    "UFV-S1 Multispectral Pod showing its five calibrated lens apertures, upwelling irradiance sensor and quick-release mounting plate",
  ),
  gcs7: asset(
    "platforms/ufv-gcs-7.jpg",
    "UFV-GCS-7 field console open in its sealed transit case, with the bright display, joystick and directional antenna deployed",
  ),
  core: asset(
    "platforms/ufv-core-subsystems.jpg",
    "Flat-lay of the UFV airframe component kit: carbon-fibre plates and arms, brushless motors, flight controller, battery, wiring harness, propeller and fastener set",
  ),
} as const;

/* -------------------------------------------------------------------------- */
/*  In-service photography                                                    */
/* -------------------------------------------------------------------------- */

export const fieldMedia = {
  ag25Spraying: asset(
    "platforms/ufv-ag25-pro-spraying.jpg",
    "UFV-AG25 Pro spraying a paddy field at low altitude, with mist fanning out beneath its nozzle rails at golden hour",
  ),
  v15Flight: asset(
    "platforms/ufv-v15-surveyor-flight.jpg",
    "UFV-V15 Surveyor in cruise over the braided river channels and paddy fields of the Bengal delta, lift rotors feathered",
  ),
  m8Field: asset(
    "platforms/ufv-m8-inspector-field.jpg",
    "UFV-M8 Inspector holding a hover beside a high-voltage transmission tower, its gimbal trained on an insulator string",
  ),
  r4Field: asset(
    "platforms/ufv-r4-rapid-response-field.jpg",
    "UFV-R4 Rapid Response hovering over a flooded embankment in the rain, with brown floodwater either side of the bund",
  ),
} as const;

/** Every generated airframe image, for galleries that want a flat list. */
export const airframeGallery: MediaAsset[] = [
  ...Object.values(airframeMedia),
  ...Object.values(fieldMedia),
];

/* -------------------------------------------------------------------------- */
/*  Cinematic version — page backdrops                                       */
/* -------------------------------------------------------------------------- */

/**
 * Full-bleed masthead and footer photography for `/baykar`.
 *
 * These are shot or graded almost black on purpose and always sit under a scrim
 * in `PageHeader`, because they carry white headline type at up to 5rem. They
 * are context, not content: no caption, no attribution, decorative to a screen
 * reader (`alt=""`) since the headline beside them already says what the page is.
 */
export const cinematicBackdrops = {
  hero: asset("cinematic/bg-hero.jpg", "", 1376, 768),
  platforms: asset("cinematic/bg-platforms.jpg", "", 1376, 768),
  capabilities: asset("cinematic/bg-capabilities.jpg", "", 1376, 768),
  academy: asset("cinematic/bg-academy.jpg", "", 1376, 768),
  partners: asset("cinematic/bg-partners.jpg", "", 1376, 768),
  compliance: asset("cinematic/bg-compliance.jpg", "", 1376, 768),
  about: asset("cinematic/bg-about.jpg", "", 1376, 768),
  contact: asset("cinematic/bg-contact.jpg", "", 1376, 768),
  configure: asset("cinematic/bg-configure.jpg", "", 1376, 768),
  footer: asset("cinematic/bg-footer.jpg", "", 1584, 672),
} as const;
