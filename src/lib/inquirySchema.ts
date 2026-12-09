import { z } from "zod";

/**
 * Shared inquiry schema — imported by the client form (react-hook-form
 * resolver) and by the server handler, so validation can never drift between
 * the two. Kept free of server-only imports so it can ship to the browser.
 */

export const inquiryTypeEnum = z.enum([
  "hardware_rfq",
  "daas_rental",
  "mro_support",
  "training_lab",
  "gov_institutional",
  "jv_investor",
]);

export const inquirySchema = z.object({
  inquiryType: inquiryTypeEnum,
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  organization: z.string().trim().min(2, "Please enter your organisation").max(160),
  email: z.string().trim().toLowerCase().email("Enter a valid work email address").max(180),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a reachable phone number")
    .max(32, "Phone number is too long")
    .regex(/^[+()\-\s\d]{7,32}$/, "Use digits, spaces, +, - or brackets only"),
  country: z.string().trim().min(2, "Please select a country").max(90),
  projectDetails: z
    .string()
    .trim()
    .min(30, "Please give us a sentence or two — 30 characters minimum")
    .max(4000, "Please keep details under 4,000 characters"),
  estimatedTimeline: z.string().trim().max(80).optional(),
  platformInterest: z.string().trim().max(120).optional(),
  procurementModel: z.string().trim().max(40).optional(),
  quantity: z.string().trim().max(40).optional(),
  budgetRange: z.string().trim().max(60).optional(),
  siteLocation: z.string().trim().max(160).optional(),
  aircraftTailNumber: z.string().trim().max(60).optional(),
  courseCode: z.string().trim().max(40).optional(),
  clearanceReference: z.string().trim().max(80).optional(),
  hectares: z.string().trim().max(40).optional(),
  partnershipTrack: z.string().trim().max(80).optional(),
  /**
   * Configured drone build from the customiser (version three). Kept as one
   * optional object so the existing inquiry contract is untouched: a
   * configuration is an attachment to an RFQ, not a new required field.
   */
  droneBuild: z
    .object({
      configurationId: z.string().trim().max(40),
      summary: z.string().trim().max(400),
      options: z.record(z.string(), z.array(z.string().trim().max(80)).max(12)).optional(),
      estimate: z
        .object({
          low: z.number().nonnegative(),
          high: z.number().nonnegative(),
          leadWeeks: z.string().trim().max(40),
        })
        .optional(),
    })
    .optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please accept the data-handling notice to continue" }),
  }),
  source: z.string().trim().max(200).optional(),
});

export type InquirySchemaInput = z.input<typeof inquirySchema>;
export type InquirySchemaValues = z.output<typeof inquirySchema>;
