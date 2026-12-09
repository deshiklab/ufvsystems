import type { InquiryFieldKey } from "@/types/cms";

export interface FieldConfig {
  key: InquiryFieldKey;
  label: string;
  placeholder?: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "checkbox";
  required: boolean;
  options?: { value: string; label: string }[];
  hint?: string;
  /** Full-width in the two-column grid. */
  wide?: boolean;
  colSpan?: 1 | 2;
}

/**
 * Field registry. The smart form composes itself from the intent's field list
 * plus the shared core, so adding a field in the CMS adds it to the UI.
 */
export const fieldRegistry: Record<InquiryFieldKey, FieldConfig> = {
  fullName: {
    key: "fullName",
    label: "Full name",
    placeholder: "e.g. Tanvir Ahmed",
    type: "text",
    required: true,
  },
  organization: {
    key: "organization",
    label: "Organisation",
    placeholder: "Company, ministry or university",
    type: "text",
    required: true,
  },
  email: {
    key: "email",
    label: "Work email",
    placeholder: "you@organisation.com",
    type: "email",
    required: true,
  },
  phone: {
    key: "phone",
    label: "Phone",
    placeholder: "+880 1XXX XXXXXX",
    type: "tel",
    required: true,
    hint: "Include country code if outside Bangladesh.",
  },
  country: {
    key: "country",
    label: "Country",
    type: "select",
    required: true,
    options: [
      { value: "Bangladesh", label: "Bangladesh" },
      { value: "India", label: "India" },
      { value: "Nepal", label: "Nepal" },
      { value: "Bhutan", label: "Bhutan" },
      { value: "Sri Lanka", label: "Sri Lanka" },
      { value: "Myanmar", label: "Myanmar" },
      { value: "Thailand", label: "Thailand" },
      { value: "Malaysia", label: "Malaysia" },
      { value: "Singapore", label: "Singapore" },
      { value: "Indonesia", label: "Indonesia" },
      { value: "United Arab Emirates", label: "United Arab Emirates" },
      { value: "Saudi Arabia", label: "Saudi Arabia" },
      { value: "Türkiye", label: "Türkiye" },
      { value: "United Kingdom", label: "United Kingdom" },
      { value: "European Union", label: "European Union" },
      { value: "United States", label: "United States" },
      { value: "Other", label: "Other" },
    ],
  },
  projectDetails: {
    key: "projectDetails",
    label: "Requirement detail",
    placeholder:
      "Describe the site, the mission, quantities, sensors, timeline and anything that constrains the solution. The more specific, the more useful our first reply.",
    type: "textarea",
    required: true,
    wide: true,
    colSpan: 2,
  },
  platformInterest: {
    key: "platformInterest",
    label: "Platform of interest",
    type: "select",
    required: true,
    options: [
      { value: "UFV-AG25 Pro", label: "UFV-AG25 Pro — agricultural sprayer" },
      { value: "UFV-V15 Surveyor", label: "UFV-V15 Surveyor — VTOL mapping" },
      { value: "UFV-M8 Inspector", label: "UFV-M8 Inspector — thermal inspection" },
      { value: "UFV-R4 Rapid Response", label: "UFV-R4 — public safety" },
      { value: "UFV-H30 Heavy Lift", label: "UFV-H30 — logistics / spreading" },
      { value: "UFV-V15S Sentinel", label: "UFV-V15S Sentinel — surveillance" },
      { value: "UFV-S1 Multispectral", label: "UFV-S1 — multispectral pod" },
      { value: "UFV-GCS-7 Console", label: "UFV-GCS-7 — ground station" },
      { value: "Subsystems & spares", label: "Airframes, avionics & spares" },
      { value: "Not yet decided", label: "Not yet decided — advise me" },
    ],
  },
  procurementModel: {
    key: "procurementModel",
    label: "Supply model",
    type: "select",
    required: true,
    options: [
      { value: "CBU", label: "CBU — completely built-up" },
      { value: "SKD", label: "SKD — semi-knocked down" },
      { value: "CKD", label: "CKD — completely knocked down" },
      { value: "OEM/ODM", label: "OEM / ODM manufacturing" },
      { value: "Undecided", label: "Undecided — advise me" },
    ],
  },
  quantity: {
    key: "quantity",
    label: "Quantity / seats",
    placeholder: "e.g. 6 aircraft, or 12 trainees",
    type: "text",
    required: false,
  },
  estimatedTimeline: {
    key: "estimatedTimeline",
    label: "Required timeline",
    type: "select",
    required: false,
    options: [
      { value: "Within 1 month", label: "Within 1 month" },
      { value: "1–3 months", label: "1–3 months" },
      { value: "3–6 months", label: "3–6 months" },
      { value: "6–12 months", label: "6–12 months" },
      { value: "Planning / budget cycle", label: "Planning / next budget cycle" },
    ],
  },
  budgetRange: {
    key: "budgetRange",
    label: "Indicative budget",
    type: "select",
    required: false,
    options: [
      { value: "Under US$ 25k", label: "Under US$ 25,000" },
      { value: "US$ 25k–100k", label: "US$ 25,000 – 100,000" },
      { value: "US$ 100k–500k", label: "US$ 100,000 – 500,000" },
      { value: "Above US$ 500k", label: "Above US$ 500,000" },
      { value: "Not yet defined", label: "Not yet defined" },
    ],
  },
  hectares: {
    key: "hectares",
    label: "Area per season",
    placeholder: "e.g. 450 hectares of paddy",
    type: "text",
    required: false,
  },
  siteLocation: {
    key: "siteLocation",
    label: "Site location",
    placeholder: "District, upazila, or coordinates",
    type: "text",
    required: true,
  },
  aircraftTailNumber: {
    key: "aircraftTailNumber",
    label: "Aircraft serial / registration",
    placeholder: "e.g. UFV-AG25-0142",
    type: "text",
    required: true,
    hint: "Found on the airframe plate or in your delivery documents.",
  },
  courseCode: {
    key: "courseCode",
    label: "Course or program",
    type: "select",
    required: true,
    options: [
      { value: "RPC-MR", label: "RPC-MR — Remote Pilot Certification (Multi-Rotor)" },
      { value: "SPC-VTOL", label: "SPC-VTOL — Survey Pilot Conversion (VTOL)" },
      { value: "TECH-A1", label: "TECH-A1 — Assembly & Integration Technician" },
      { value: "TECH-M2", label: "TECH-M2 — Maintenance & Overhaul Engineering" },
      { value: "GEO-D1", label: "GEO-D1 — Aerial Geomatics Analyst" },
      { value: "LAB-I1", label: "LAB-I1 — Lab Instructor Certification" },
      { value: "LAB-F/R/C", label: "Turnkey laboratory installation" },
      { value: "Advisory", label: "Training advisory — advise me" },
    ],
  },
  clearanceReference: {
    key: "clearanceReference",
    label: "Tender / clearance reference",
    placeholder: "Tender number, MoD file ref, or procurement ID",
    type: "text",
    required: true,
  },
  partnershipTrack: {
    key: "partnershipTrack",
    label: "Partnership track",
    type: "select",
    required: true,
    options: [
      { value: "OEM/ODM manufacturing", label: "OEM / ODM manufacturing" },
      { value: "Institutional JV", label: "Institutional / B2G joint venture" },
      { value: "Distribution", label: "Territorial distribution" },
      { value: "Equity investment", label: "Equity investment" },
      { value: "Technology transfer", label: "Technology transfer & licensing" },
      { value: "Other", label: "Other — explain below" },
    ],
  },
  consent: {
    key: "consent",
    label: "I agree to UFV Systems storing these details to respond to my inquiry.",
    type: "checkbox",
    required: true,
    wide: true,
    colSpan: 2,
  },
};

/** Fields present in every inquiry, in render order. */
export const coreFieldOrder: InquiryFieldKey[] = [
  "fullName",
  "organization",
  "email",
  "phone",
  "country",
  // intent-specific fields are injected here
  "projectDetails",
  "consent",
];
