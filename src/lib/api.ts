import "server-only";

import { inquirySchema } from "@/lib/inquirySchema";
import { inquiryDefinitions } from "@/data/partnersRoadmap";
import type { InquiryResponse, InquirySubmission, InquiryType } from "@/types/cms";

/**
 * UFV Systems — inquiry submission boundary
 * ----------------------------------------
 * Phase 1: validates, generates a reference and returns a mock CRM receipt.
 * Phase 2: replace `dispatchToCrm` with a fetch to the CRM / ticketing API.
 * The schema and the `InquiryResponse` contract do not change.
 */

export { inquirySchema } from "@/lib/inquirySchema";
export type { InquirySchemaInput } from "@/lib/inquirySchema";

/** Fields each intent requires beyond the shared core (server-enforced). */
const requiredByIntent: Record<InquiryType, (keyof InquirySubmission)[]> = {
  hardware_rfq: ["platformInterest", "procurementModel"],
  daas_rental: ["siteLocation"],
  mro_support: ["aircraftTailNumber"],
  training_lab: ["courseCode"],
  gov_institutional: ["clearanceReference"],
  jv_investor: ["partnershipTrack"],
};

function generateReference(): string {
  const now = new Date();
  const year = now.getUTCFullYear().toString().slice(-2);
  const dayOfYear = Math.floor(
    (now.getTime() - Date.UTC(now.getUTCFullYear(), 0, 0)) / 86_400_000,
  )
    .toString()
    .padStart(3, "0");
  const random = Math.floor(Math.random() * 19_683)
    .toString(36)
    .toUpperCase()
    .padStart(3, "0");
  return `UFV-${year}${dayOfYear}-${random}`;
}

/**
 * Phase 2 CRM hook. Deliberately isolated so it is the only thing that
 * changes when the backend arrives.
 */
async function dispatchToCrm(
  payload: InquirySubmission,
  reference: string,
): Promise<{ ticketId: string; routedTo: string }> {
  const definition =
    inquiryDefinitions.find((d) => d.value === payload.inquiryType) ?? inquiryDefinitions[0];

  // Phase 1: structured audit line in the server log — routing metadata only,
  // no free-text requirement content and no contact details.
  if (process.env.NODE_ENV !== "test") {
    console.info(
      `[inquiry] ${reference} → ${definition.routesTo} · type=${payload.inquiryType} · country=${payload.country}`,
    );
  }

  return { ticketId: reference, routedTo: definition.routesTo };
}

export async function submitInquiry(raw: unknown): Promise<InquiryResponse> {
  const parsed = inquirySchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "_form");
      fieldErrors[key] = [...(fieldErrors[key] ?? []), issue.message];
    }
    return {
      ok: false,
      reference: "",
      receivedAt: new Date().toISOString(),
      routedTo: "",
      slaHours: 0,
      message: "Some required details are missing or invalid. Please review the highlighted fields.",
      fieldErrors,
    };
  }

  const payload = parsed.data as InquirySubmission;
  const definition =
    inquiryDefinitions.find((d) => d.value === payload.inquiryType) ?? inquiryDefinitions[0];

  const missing = requiredByIntent[payload.inquiryType].filter((key) => {
    const value = payload[key];
    return typeof value !== "string" || value.trim().length === 0;
  });

  if (missing.length > 0) {
    return {
      ok: false,
      reference: "",
      receivedAt: new Date().toISOString(),
      routedTo: definition.routesTo,
      slaHours: definition.slaHours,
      message: "A few fields specific to this request type are still required.",
      fieldErrors: Object.fromEntries(
        missing.map((key) => [
          String(key),
          ["This field is required for the selected inquiry type"],
        ]),
      ),
    };
  }

  const reference = generateReference();
  const { routedTo, ticketId } = await dispatchToCrm(payload, reference);

  return {
    ok: true,
    reference: ticketId,
    receivedAt: new Date().toISOString(),
    routedTo,
    slaHours: definition.slaHours,
    message: `Inquiry received and routed to ${routedTo}. A specialist will respond within ${
      definition.slaHours <= 24
        ? `${definition.slaHours} hours`
        : `${definition.slaHours / 24} business days`
    }.`,
  };
}
