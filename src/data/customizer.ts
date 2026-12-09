import type { DronePlatform } from "@/types/cms";

/* ==========================================================================
   Drone customiser — configuration model
   --------------------------------------------------------------------------
   A structured order form in thirteen steps. Every option carries a price
   delta (USD), a mass delta (grams) and the stage it affects, so the
   configurator can compute a live mass-and-balance envelope, a cost band and
   a realistic lead time instead of just collecting a list of checkboxes.
   ========================================================================== */

export type CustomizerStepId =
  | "airframe"
  | "range"
  | "capacity"
  | "batteries"
  | "comms"
  | "controllers"
  | "rotors"
  | "rotorCount"
  | "sensors"
  | "attachments"
  | "features"
  | "certifications"
  | "extras";

export type DroneClass = "nano" | "small" | "medium" | "large";

export interface ConfigOption {
  id: string;
  label: string;
  detail?: string;
  /** Price delta in USD. Negative values are permitted for downgrades. */
  price: number;
  /** Mass delta in grams. */
  mass: number;
  /** Extra lead time in weeks. */
  lead: number;
  /** Which subsystem this touches; used by the compatibility engine. */
  group?: string;
  /** Options that cannot be combined with this one. */
  conflicts?: string[];
  /** Options that become mandatory when this one is picked. */
  requires?: string[];
  /** Human note surfaced when the option is incompatible with the airframe. */
  note?: string;
}

export interface CustomizerStep {
  id: CustomizerStepId;
  index: number;
  title: string;
  shortTitle: string;
  /** One line explaining why the engineer asks this. */
  purpose: string;
  /** "single" behaves like a radio group, "multi" like checkboxes. */
  mode: "single" | "multi";
  options: ConfigOption[];
  /** Minimum selections for a multi step before it counts as complete. */
  minSelections?: number;
  /** Steps where the customer may skip without blocking the review. */
  optional?: boolean;
}

/* -------------------------------------------------------------------------- */
/*  Base airframes                                                            */
/* -------------------------------------------------------------------------- */

export interface AirframeBase {
  id: string;
  name: string;
  class: DroneClass;
  /** Base price in USD, ex-works Gazipur. */
  basePrice: number;
  /** Base empty mass in grams. */
  baseMass: number;
  /** Maximum take-off mass in grams; the envelope ceiling. */
  mtow: number;
  /** Nominal usable payload in grams. */
  payload: number;
  /** Base endurance at half payload, in minutes. */
  endurance: number;
  /** Base control range in kilometres. */
  rangeKm: number;
  /** Compatible rotor counts. */
  rotorCounts: number[];
  blurb: string;
}

export const airframeBases: AirframeBase[] = [
  {
    id: "nano-scout",
    name: "Nano Scout",
    class: "nano",
    basePrice: 4200,
    baseMass: 620,
    mtow: 1600,
    payload: 420,
    endurance: 32,
    rangeKm: 6,
    rotorCounts: [4],
    blurb:
      "Sub-kilogram reconnaissance airframe for confined spaces, building interiors and rapid response.",
  },
  {
    id: "small-multirotor",
    name: "Small Multi-Rotor",
    class: "small",
    basePrice: 9800,
    baseMass: 1600,
    mtow: 6200,
    payload: 2400,
    endurance: 46,
    rangeKm: 15,
    rotorCounts: [4, 6],
    blurb:
      "The inspection workhorse: thermal and zoom payloads, 46 minutes, folded into a backpack.",
  },
  {
    id: "medium-lift",
    name: "Medium Lift",
    class: "medium",
    basePrice: 18600,
    baseMass: 7400,
    mtow: 24500,
    payload: 12000,
    endurance: 38,
    rangeKm: 12,
    rotorCounts: [4, 6, 8],
    blurb:
      "Twelve-kilogram payload class for logistics, spreading and multi-sensor survey arrays.",
  },
  {
    id: "agri-heavy",
    name: "Agricultural Heavy Lift",
    class: "large",
    basePrice: 24600,
    baseMass: 26000,
    mtow: 68500,
    payload: 25000,
    endurance: 22,
    rangeKm: 5,
    rotorCounts: [6, 8],
    blurb:
      "Twin-tank sprayer built for delta paddy: radar-locked nozzle height and IP67 airframe.",
  },
  {
    id: "vtol-fixed",
    name: "VTOL Fixed-Wing",
    class: "medium",
    basePrice: 41900,
    baseMass: 8200,
    mtow: 21000,
    payload: 3200,
    endurance: 150,
    rangeKm: 30,
    rotorCounts: [4],
    blurb:
      "Quad-lift VTOL that transitions to fixed-wing cruise for long-endurance mapping.",
  },
];

/* -------------------------------------------------------------------------- */
/*  The thirteen steps                                                        */
/* -------------------------------------------------------------------------- */

export const customizerSteps: CustomizerStep[] = [
  {
    id: "range",
    index: 1,
    title: "Flight range",
    shortTitle: "Range",
    purpose:
      "Range is a function of battery chemistry, antenna gain and airframe drag. Pick the mission radius; we size the rest around it.",
    mode: "single",
    options: [
      {
        id: "range-5",
        label: "Up to 5 km",
        detail: "Short-radius site work, single operator, line of sight.",
        price: 0,
        mass: 0,
        lead: 0,
      },
      {
        id: "range-15",
        label: "Up to 15 km",
        detail: "Standard industrial radius with a high-gain ground antenna.",
        price: 1450,
        mass: 180,
        lead: 1,
      },
      {
        id: "range-30",
        label: "Up to 30 km",
        detail: "Beyond-visual-line-of-sight ready; requires BTRC spectrum clearance.",
        price: 4200,
        mass: 420,
        lead: 2,
      },
      {
        id: "range-60",
        label: "Up to 60 km",
        detail: "Relay or satellite link; institutional clearance and a training block.",
        price: 12800,
        mass: 890,
        lead: 5,
      },
    ],
  },
  {
    id: "capacity",
    index: 2,
    title: "Load capacity",
    shortTitle: "Capacity",
    purpose:
      "Usable payload after batteries and avionics. Selecting above the airframe ceiling triggers an airframe recommendation rather than a silent overspec.",
    mode: "single",
    options: [
      {
        id: "cap-05",
        label: "0.5 kg",
        detail: "Nano sensors, single camera, RFID reader.",
        price: 0,
        mass: 500,
        lead: 0,
      },
      {
        id: "cap-2",
        label: "2 kg",
        detail: "Thermal + zoom gimbal, multispectral pod, small speaker.",
        price: 900,
        mass: 2000,
        lead: 0,
      },
      {
        id: "cap-6",
        label: "6 kg",
        detail: "LiDAR head, spray kit, cargo box, dual gimbal array.",
        price: 3200,
        mass: 6000,
        lead: 1,
      },
      {
        id: "cap-12",
        label: "12 kg",
        detail: "Logistics payload, granular spreader, heavy sensor stack.",
        price: 7400,
        mass: 12000,
        lead: 2,
      },
      {
        id: "cap-25",
        label: "25 kg",
        detail: "Agricultural spray tank or emergency relief drop.",
        price: 11800,
        mass: 25000,
        lead: 3,
      },
      {
        id: "cap-40",
        label: "40 kg+",
        detail: "Twin-airframe heavy lift; engineered per project.",
        price: 26500,
        mass: 40000,
        lead: 8,
        note: "Requires a heavy-lift airframe; the estimator will flag this.",
      },
    ],
  },
  {
    id: "batteries",
    index: 3,
    title: "Battery pack & count",
    shortTitle: "Batteries",
    purpose:
      "Batteries are the single biggest driver of endurance, mass and field logistics. Choose chemistry, then how many packs ship with the aircraft.",
    mode: "single",
    options: [
      {
        id: "bat-liion-2",
        label: "2 × Li-ion 6S 12 Ah",
        detail: "Standard endurance, 280 cycles, 1.4 kg each.",
        price: 0,
        mass: 2800,
        group: "power",
        lead: 0,
      },
      {
        id: "bat-liion-4",
        label: "4 × Li-ion 6S 12 Ah",
        detail: "Two spare packs: continuous rotation through a working day.",
        price: 1180,
        mass: 5600,
        group: "power",
        lead: 0,
      },
      {
        id: "bat-lipo-4",
        label: "4 × LiPo 6S 22 Ah",
        detail: "Higher burst current, shorter life, best for heavy-lift sprints.",
        price: 2140,
        mass: 8400,
        group: "power",
        lead: 1,
      },
      {
        id: "bat-smart-hot",
        label: "Smart hot-swap dock × 2",
        detail: "BMS-managed packs with a field dock; swaps in under 20 seconds.",
        price: 5400,
        mass: 9100,
        group: "power",
        lead: 2,
      },
      {
        id: "bat-hybrid",
        label: "Hybrid generator range extender",
        detail: "Petrol range extender for VTOL; adds 4× endurance and a service schedule.",
        price: 16500,
        mass: 14200,
        group: "power",
        lead: 4,
        note: "Fixed-wing only; adds a maintenance regime.",
      },
    ],
  },
  {
    id: "comms",
    index: 4,
    title: "Communications",
    shortTitle: "Comms",
    purpose:
      "How the aircraft talks to the ground. Every option above 2.4 GHz requires a BTRC licence before first flight.",
    mode: "single",
    options: [
      {
        id: "comms-24",
        label: "2.4 GHz ISRC",
        detail: "Licence-exempt short range; 4 km practical.",
        price: 0,
        mass: 60,
        lead: 0,
      },
      {
        id: "comms-58",
        label: "5.8 GHz video + 2.4 GHz control",
        detail: "Cleaner image at short range where the band is quiet.",
        price: 640,
        mass: 120,
        lead: 0,
      },
      {
        id: "comms-lte",
        label: "4G/LTE cellular link",
        detail: "City-scale BVLOS where the mobile network is reliable.",
        price: 2900,
        mass: 340,
        lead: 2,
      },
      {
        id: "comms-mesh",
        label: "AES-256 mesh radio",
        detail: "Encrypted mesh between aircraft; full BTRC spectrum authorisation.",
        price: 4600,
        mass: 520,
        lead: 3,
      },
      {
        id: "comms-sat",
        label: "SATCOM terminal",
        detail: "Over-horizon command for coastal and riverine operations.",
        price: 18400,
        mass: 2600,
        lead: 6,
        note: "Institutional clearance and a subscription are required.",
      },
    ],
  },
  {
    id: "controllers",
    index: 5,
    title: "Controllers & ground station",
    shortTitle: "Controllers",
    purpose:
      "The control surface you operate from, plus the autopilot that flies the mission. Autopilot choice sets the autonomy ceiling.",
    mode: "single",
    options: [
      {
        id: "gcs-handheld",
        label: "Handheld controller + phone mount",
        detail: "Entry point; 6 km range, basic waypoint planning.",
        price: 0,
        mass: 0, // ground equipment: carried by the operator, not the airframe
        group: "ground",
        lead: 0,
      },
      {
        id: "gcs-7",
        label: "GCS-7 field console",
        detail: "1,200 nit display, 7-hour hot-swap battery, dual link, IP65.",
        price: 3200,
        mass: 0,
        group: "ground",
        lead: 1,
      },
      {
        id: "gcs-twin",
        label: "Twin-console mission kit",
        detail: "Pilot and payload operator stations with shared telemetry.",
        price: 8600,
        mass: 0,
        group: "ground",
        lead: 2,
      },
      {
        id: "ap-px4",
        label: "Open autopilot (PX4-class)",
        detail: "Full source access for in-house autonomy development.",
        price: 480,
        mass: 90,
        lead: 0,
        group: "autopilot",
      },
      {
        id: "ap-skylink",
        label: "UFV Skylink autonomy stack",
        detail: "Proprietary firmware, BVLOS mission engine and fleet telemetry.",
        price: 2400,
        mass: 110,
        lead: 1,
        group: "autopilot",
      },
    ],
  },
  {
    id: "rotors",
    index: 6,
    title: "Rotor type",
    shortTitle: "Rotors",
    purpose:
      "Propeller material and profile trade noise, efficiency and repairability. Field-replaceable blades matter more than theoretical efficiency.",
    mode: "single",
    options: [
      {
        id: "rot-folding",
        label: "Carbon folding props",
        detail: "Quick-release hub, packs into a case, 48 in span class.",
        price: 0,
        mass: 0,
        lead: 0,
      },
      {
        id: "rot-quiet",
        label: "Low-noise scimitar props",
        detail: "~6 dB quieter at cruise; preferred for populated areas.",
        price: 580,
        mass: 40,
        lead: 1,
      },
      {
        id: "rot-composite",
        label: "High-efficiency composite props",
        detail: "+8% endurance at the cost of a longer chord and heavier hub.",
        price: 960,
        mass: 150,
        lead: 1,
      },
      {
        id: "rot-ducted",
        label: "Ducted fan units",
        detail: "Guarded thrust for close inspection and indoor work.",
        price: 3400,
        mass: 1400,
        lead: 3,
      },
      {
        id: "rot-coaxial",
        label: "Coaxial rotor pairs",
        detail: "Compact footprint and redundancy; heavier hub assembly.",
        price: 5200,
        mass: 2100,
        lead: 3,
      },
    ],
  },
  {
    id: "rotorCount",
    index: 7,
    title: "Number of rotors",
    shortTitle: "Rotor count",
    purpose:
      "More rotors buy redundancy and payload, at the cost of mass and maintenance points. Counts outside the airframe's envelope are blocked.",
    mode: "single",
    options: [
      {
        id: "rc-4",
        label: "Quad (×4)",
        detail: "Simplest maintenance, best efficiency, no single-motor redundancy.",
        price: 0,
        mass: 0,
        lead: 0,
      },
      {
        id: "rc-6",
        label: "Hexa (×6)",
        detail: "Survives one motor loss; ~15% more mass in arms and ESCs.",
        price: 1800,
        mass: 900,
        lead: 1,
      },
      {
        id: "rc-8",
        label: "Octo (×8)",
        detail: "Heavy-lift redundancy for agricultural and logistics work.",
        price: 3600,
        mass: 1900,
        lead: 2,
      },
      {
        id: "rc-8-coax",
        label: "Octo coaxial (×8 pairs)",
        detail: "Maximum thrust density in a smaller footprint.",
        price: 5900,
        mass: 3200,
        lead: 3,
      },
    ],
  },
  {
    id: "sensors",
    index: 8,
    title: "Camera & sensors",
    shortTitle: "Sensors",
    purpose:
      "The payload defines the deliverable. Each sensor is integrated, powered and calibrated by us, which is what keeps the warranty valid.",
    mode: "multi",
    minSelections: 1,
    options: [
      {
        id: "s-zoom30",
        label: "30× optical zoom",
        detail: "Daylight inspection and identification at 120 m.",
        price: 1400,
        mass: 620,
        lead: 0,
      },
      {
        id: "s-thermal",
        label: "Radiometric thermal (640×512)",
        detail: "Temperature per pixel; used for insulator and hot-spot detection.",
        price: 3400,
        mass: 480,
        lead: 1,
      },
      {
        id: "s-multi5",
        label: "Five-band multispectral pod",
        detail: "Calibrated reflectance for NDVI-class crop and water analytics.",
        price: 4900,
        mass: 380,
        lead: 1,
      },
      {
        id: "s-lidar",
        label: "Survey LiDAR head",
        detail: "1,550 nm, 2 cm accuracy, point cloud in the same flight as photogrammetry.",
        price: 12800,
        mass: 1650,
        lead: 3,
        conflicts: ["s-thermal"],
      },
      {
        id: "s-ppk",
        label: "PPK/RTK GNSS module",
        detail: "Centimetre positioning without a base station network.",
        price: 2600,
        mass: 240,
        lead: 1,
      },
      {
        id: "s-speaker",
        label: "Acoustic broadcast (110 dB)",
        detail: "Alert and instruction broadcast for public-safety work.",
        price: 780,
        mass: 460,
        lead: 0,
      },
      {
        id: "s-spray",
        label: "Spray kit (twin tank)",
        detail: "Radar terrain following, eight nozzles, four-minute flush.",
        price: 5200,
        mass: 3200,
        lead: 1,
        group: "effector",
      },
      {
        id: "s-spreader",
        label: "Granular spreader",
        detail: "30 kg hopper, variable-rate auger, 2–12 m spread width.",
        price: 3800,
        mass: 4200,
        lead: 1,
        group: "effector",
        conflicts: ["s-spray"],
      },
    ],
  },
  {
    id: "attachments",
    index: 9,
    title: "Attachments",
    shortTitle: "Attachments",
    purpose:
      "Airframe-level hardware: how the aircraft is carried, dropped from, or mounted when it is not flying.",
    mode: "multi",
    options: [
      {
        id: "at-cargo",
        label: "Cargo release pod",
        detail: "Servo-latched 6 kg bay with a payload-delivery log.",
        price: 1650,
        mass: 1400,
        lead: 1,
      },
      {
        id: "at-winches",
        label: "Winch / tether assembly",
        detail: "Tethered power for persistent observation from a fixed point.",
        price: 7400,
        mass: 2600,
        lead: 3,
      },
      {
        id: "at-light",
        label: "Dual searchlight array",
        detail: "12,000 lumen daylight-balanced illumination for night response.",
        price: 1180,
        mass: 620,
        lead: 0,
      },
      {
        id: "at-case",
        label: "Rugged transit case",
        detail: "IP67 case with cut foam and a pressure valve.",
        price: 420,
        mass: 0,
        group: "ground",
        lead: 0,
      },
      {
        id: "at-transport",
        label: "Vehicle roof-mount cradle",
        detail: "Lockable cradle and charging pass-through for rapid redeployment.",
        price: 2600,
        mass: 0,
        lead: 2,
      },
      {
        id: "at-swappable",
        label: "Swappable payload bay",
        detail: "Tool-free bay so one airframe carries multiple sensor sets per day.",
        price: 1980,
        mass: 540,
        lead: 2,
      },
    ],
  },
  {
    id: "features",
    index: 10,
    title: "Custom features",
    shortTitle: "Features",
    purpose:
      "Software and behaviour that change how the aircraft flies, not what it carries.",
    mode: "multi",
    options: [
      {
        id: "f-obstacle",
        label: "Omnidirectional obstacle avoidance",
        detail: "Stereo + radar sensing with automatic re-plan.",
        price: 2900,
        mass: 460,
        lead: 1,
      },
      {
        id: "f-terrain",
        label: "Radar terrain following",
        detail: "±15 cm height hold over bunds, terraces and channels.",
        price: 3400,
        mass: 520,
        lead: 1,
      },
      {
        id: "f-bvlos",
        label: "BVLOS mission engine",
        detail: "Detect-and-avoid logic, corridor planning, lost-link recovery.",
        price: 4600,
        mass: 0,
        lead: 2,
        note: "Requires BTRC clearance and a CAAB permission per operation.",
      },
      {
        id: "f-swarm",
        label: "Multi-aircraft coordination",
        detail: "Up to five aircraft on one plan with shared deconfliction.",
        price: 8800,
        mass: 0,
        lead: 4,
      },
      {
        id: "f-utm",
        label: "UTM / fleet telemetry integration",
        detail: "Live fleet view, maintenance triggers and regulator export.",
        price: 3900,
        mass: 0,
        lead: 2,
      },
      {
        id: "f-ip54",
        label: "Weatherproofing to IP67",
        detail: "Sealed harnesses, conformal coating, rain-capable airframe.",
        price: 1900,
        mass: 180,
        lead: 1,
      },
      {
        id: "f-ai",
        label: "On-board AI detection",
        detail: "On-aircraft inference for people, vehicles and defects.",
        price: 6400,
        mass: 320,
        lead: 3,
      },
    ],
  },
  {
    id: "certifications",
    index: 11,
    title: "Certifications & clearance",
    shortTitle: "Certifications",
    purpose:
      "Documentation and approvals. These do not change the aircraft; they change what you are allowed to do with it.",
    mode: "multi",
    options: [
      {
        id: "c-caab",
        label: "CAAB registration & airworthiness file",
        detail: "UAS registration, type file and a signed acceptance test report.",
        price: 1200,
        mass: 0,
        lead: 2,
      },
      {
        id: "c-btrc",
        label: "BTRC spectrum authorisation",
        detail: "Frequency licence for telemetry and video above licence-exempt bands.",
        price: 2400,
        mass: 0,
        lead: 3,
      },
      {
        id: "c-mod",
        label: "MoD end-user certificate",
        detail: "Controlled-item clearance for surveillance-capable configuration.",
        price: 3600,
        mass: 0,
        lead: 5,
      },
      {
        id: "c-iso",
        label: "ISO 9001 production traceability pack",
        detail: "Serialised component history and inspection records.",
        price: 980,
        mass: 0,
        lead: 1,
      },
      {
        id: "c-faa",
        label: "Remote-ID / FAA-style compliance file",
        detail: "Broadcast identification and export documentation for partner markets.",
        price: 1450,
        mass: 0,
        lead: 2,
      },
      {
        id: "c-training",
        label: "Operator certification block",
        detail: "Two pilots certified on the delivered configuration.",
        price: 3200,
        mass: 0,
        lead: 2,
      },
    ],
  },
  {
    id: "extras",
    index: 12,
    title: "Additional parts",
    shortTitle: "Spares",
    purpose:
      "Spares and consumables stocked against your fleet, so an unserviceable aircraft is a swap rather than a shipment.",
    mode: "multi",
    options: [
      {
        id: "x-arms",
        label: "Spare arm set (×2)",
        detail: "Field-replaceable arm with motor and ESC pre-fitted.",
        price: 780,
        mass: 1600,
        lead: 0,
      },
      {
        id: "x-props",
        label: "Propeller set (×4 pairs)",
        detail: "Consumable blades; the most commonly damaged part in service.",
        price: 360,
        mass: 900,
        lead: 0,
      },
      {
        id: "x-battery",
        label: "Additional battery pack",
        detail: "One more pack on the same BMS family as the primary set.",
        price: 590,
        mass: 1400,
        group: "power",
        lead: 0,
      },
      {
        id: "x-gimbal",
        label: "Spare gimbal assembly",
        detail: "Pre-calibrated gimbal so a damaged unit does not ground the fleet.",
        price: 1450,
        mass: 780,
        lead: 1,
      },
      {
        id: "x-toolkit",
        label: "Field service toolkit",
        detail: "Torque drivers, connector kit and a diagnostic dongle.",
        price: 480,
        mass: 2400,
        lead: 0,
      },
      {
        id: "x-amc",
        label: "AMC-2 first year",
        detail: "Four inspections, guaranteed spares pool, 98% uptime target.",
        price: 2100,
        mass: 0,
        lead: 0,
      },
    ],
  },
  {
    id: "airframe",
    index: 13,
    title: "Review & airframe class",
    shortTitle: "Airframe",
    purpose:
      "Last check: does the configured mass, payload and endurance sit inside an airframe we can actually build and certify?",
    mode: "single",
    options: [], // populated from airframeBases in the UI
  },
];

/* -------------------------------------------------------------------------- */
/*  Derived estimates                                                         */
/* -------------------------------------------------------------------------- */

export interface BuildSelection {
  airframeId: string | null;
  /** For multi steps: array of option ids. For single steps: one id. */
  choices: Record<string, string[]>;
}

export interface BuildEstimate {
  basePrice: number;
  optionsPrice: number;
  total: number;
  band: { low: number; high: number };
  massG: number;
  mtowG: number;
  payloadG: number;
  enduranceMin: number;
  rangeKm: number;
  leadWeeks: number;
  massMarginG: number;
  payloadMarginG: number;
  /** 0–100: how much of the airframe's mass envelope the build consumes. */
  utilisation: number;
  warnings: string[];
  blockers: string[];
}

/** Flat lookup of every option by id, so estimates never depend on step order. */
const optionIndex = new Map<string, ConfigOption>();
for (const step of customizerSteps) {
  for (const option of step.options) optionIndex.set(option.id, option);
}

export function getOption(id: string): ConfigOption | undefined {
  return optionIndex.get(id);
}

export function getStep(id: CustomizerStepId): CustomizerStep | undefined {
  return customizerSteps.find((step) => step.id === id);
}

/**
 * Compute price, mass, endurance and lead time for a build.
 *
 * The model is deliberately transparent rather than clever: mass is additive,
 * endurance degrades with the mass actually carried, and range is capped by
 * the comms option the customer picked in step 4. Blockers are hard failures
 * (outside the mass envelope, wrong rotor count); warnings are engineering
 * notes the estimator surfaces but does not block on.
 */
export function estimateBuild(selection: BuildSelection): BuildEstimate | null {
  const airframe = airframeBases.find((a) => a.id === selection.airframeId);
  if (!airframe) return null;

  const selectedIds = Object.values(selection.choices).flat();
  const options = selectedIds.map((id) => optionIndex.get(id)).filter((o): o is ConfigOption => !!o);

  const warnings: string[] = [];
  const blockers: string[] = [];

  const optionsPrice = options.reduce((sum, o) => sum + o.price, 0);
  const total = airframe.basePrice + optionsPrice;

  // Power is an engineering requirement, not a checkbox: option masses are
  // quoted against the reference medium airframe and scale with the class, so
  // a nano airframe is not credited with a 9 kg hot-swap dock.
  const massFactor = airframe.mtow / 24500;
  const effectiveMass = (option: ConfigOption) =>
    option.group === "power" ? Math.round(option.mass * massFactor) : option.mass;

  // Mass: base comes from the airframe, but the "capacity" step represents
  // payload rather than dry mass, so it is tracked separately.
  const capacityOption = selection.choices["capacity"]?.[0];
  const capacityOptionObj = capacityOption ? optionIndex.get(capacityOption) : undefined;
  const payloadG = capacityOptionObj?.mass ?? 0;

  const dryMassG =
    airframe.baseMass +
    options
      .filter((o) => o !== capacityOptionObj)
      .reduce((sum, o) => sum + effectiveMass(o), 0);

  const massG = dryMassG + payloadG;

  // Rotor count must exist on this airframe.
  const rotorChoice = selection.choices["rotorCount"]?.[0];
  if (rotorChoice) {
    const count = Number(rotorChoice.replace("rc-", "").split("-")[0]);
    if (!airframe.rotorCounts.includes(count)) {
      blockers.push(
        `${count}-rotor configuration is not qualified on the ${airframe.name}. Qualified counts: ${airframe.rotorCounts.join(", ")}.`,
      );
    }
  }

  // Mass envelope.
  const massMarginG = airframe.mtow - massG;
  if (massMarginG < 0) {
    blockers.push(
      `All-up mass exceeds the ${airframe.name} ceiling by ${Math.abs(massMarginG / 1000).toFixed(1)} kg. Move up an airframe class or reduce payload.`,
    );
  }

  // Payload envelope.
  const payloadMarginG = airframe.payload - payloadG;
  if (payloadG > airframe.mtow * 0.85) {
    // A payload larger than the aircraft's own all-up ceiling can never fly,
    // however good the paperwork.
    blockers.push(
      `A ${(payloadG / 1000).toFixed(0)} kg payload cannot be carried by the ${airframe.name} (${(airframe.payload / 1000).toFixed(1)} kg nominal, ${(airframe.mtow / 1000).toFixed(1)} kg MTOW). Select a larger airframe class.`,
    );
  } else if (payloadMarginG < 0) {
    warnings.push(
      `Requested payload exceeds the nominal ${(airframe.payload / 1000).toFixed(1)} kg for this airframe; structural reinforcement is included in the quote.`,
    );
  }

  // Endurance degrades with the fraction of MTOW carried above dry mass.
  const loadFraction = Math.min(1.6, massG / airframe.mtow);
  const enduranceMin = Math.max(6, Math.round(airframe.endurance * (1.22 - loadFraction * 0.42)));

  // Range is the smaller of the airframe's link and the comms option chosen.
  const commsId = selection.choices["comms"]?.[0];
  const commsRange: Record<string, number> = {
    "comms-24": 4,
    "comms-58": 5,
    "comms-lte": 25,
    "comms-mesh": 30,
    "comms-sat": 60,
  };
  const rangeId = selection.choices["range"]?.[0];
  const rangeCap: Record<string, number> = {
    "range-5": 5,
    "range-15": 15,
    "range-30": 30,
    "range-60": 60,
  };
  const rangeKm = Math.min(
    airframe.rangeKm > 0 ? Math.max(airframe.rangeKm, commsRange[commsId ?? ""] ?? 0) : 0,
    rangeCap[rangeId ?? ""] ?? airframe.rangeKm,
  );

  // Conflicts declared on any selected option.
  for (const option of options) {
    for (const conflict of option.conflicts ?? []) {
      if (selectedIds.includes(conflict)) {
        const other = optionIndex.get(conflict);
        blockers.push(`${option.label} cannot be combined with ${other?.label ?? conflict}.`);
      }
    }
  }

  // Notes carry their own weight.
  for (const option of options) {
    if (option.note) warnings.push(`${option.label}: ${option.note}`);
  }

  const leadWeeks =
    4 + options.reduce((max, o) => Math.max(max, o.lead), 0);

  const utilisation = Math.min(140, Math.round((massG / airframe.mtow) * 100));

  return {
    basePrice: airframe.basePrice,
    optionsPrice,
    total,
    band: { low: Math.round(total * 0.92), high: Math.round(total * 1.18) },
    massG,
    mtowG: airframe.mtow,
    payloadG,
    enduranceMin,
    rangeKm: Math.round(rangeKm),
    leadWeeks,
    massMarginG,
    payloadMarginG,
    utilisation,
    warnings: [...new Set(warnings)],
    blockers: [...new Set(blockers)],
  };
}

/** Human-readable summary used in the inquiry payload and the review step. */
export function describeBuild(
  selection: BuildSelection,
  airframeName: string,
): string {
  const parts: string[] = [airframeName];
  for (const step of customizerSteps) {
    const chosen = selection.choices[step.id];
    if (!chosen?.length) continue;
    const labels = chosen
      .map((id) => optionIndex.get(id)?.label)
      .filter(Boolean)
      .join(", ");
    if (labels) parts.push(`${step.shortTitle}: ${labels}`);
  }
  return parts.join(" · ");
}

/** Configuration reference shown to the customer, e.g. `UFV-CFG-7F2A`. */
export function configurationReference(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `UFV-CFG-${out}`;
}

/** Which platform slugs each airframe maps to, for "start from a platform". */
export const airframeToPlatform: Record<string, string> = {
  "nano-scout": "ufv-r4-rapid-response",
  "small-multirotor": "ufv-m8-inspector",
  "medium-lift": "ufv-h30-heavy-lift",
  "agri-heavy": "ufv-ag25-pro",
  "vtol-fixed": "ufv-v15-surveyor",
};

/** Pre-fill a build from a catalogue platform's category. */
export function seedFromPlatform(platform: DronePlatform | null): BuildSelection {
  if (!platform) return { airframeId: null, choices: {} };
  const seedIds: Record<string, string> = {
    "ufv-r4-rapid-response": "nano-scout",
    "ufv-m8-inspector": "small-multirotor",
    "ufv-h30-heavy-lift": "medium-lift",
    "ufv-ag25-pro": "agri-heavy",
    "ufv-v15-surveyor": "vtol-fixed",
    "ufv-v15s-sentinel": "vtol-fixed",
    "ufv-s1-multispectral": "small-multirotor",
    "ufv-gcs-7": "small-multirotor",
    "ufv-core-subsystems": "small-multirotor",
  };
  return { airframeId: seedIds[platform.slug] ?? null, choices: {} };
}
