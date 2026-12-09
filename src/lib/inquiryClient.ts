import { inquirySchema } from "@/lib/inquirySchema";
import type { InquiryResponse, InquiryType } from "@/types/cms";

/**
 * Browser-side inquiry submission.
 *
 * Two deployment modes, one function:
 *
 *  · Node server / Vercel — posts to `/api/inquiries`, which runs the shared
 *    Zod schema server-side and hands off to the CRM stub.
 *
 *  · Static export (GitHub Pages) — there is no API. If
 *    `NEXT_PUBLIC_INQUIRY_ENDPOINT` is set (Formspree, a CRM webhook, a
 *    Lambda URL), the payload is posted there. Otherwise the submission is
 *    validated locally against the same schema and acknowledged with a
 *    reference, so the demo flow is complete without a backend.
 */

const ENDPOINT = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT ?? "";

/** Client-side reference in the same shape the server issues (UFV-YYDDD-XXX). */
function localReference(): string {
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

/** Mirrors the server routing table so the receipt is identical in both modes. */
const ROUTING: Record<InquiryType, { desk: string; slaHours: number }> = {
  hardware_rfq: { desk: "Sales Engineering", slaHours: 24 },
  daas_rental: { desk: "Field Operations", slaHours: 24 },
  mro_support: { desk: "MRO Service Desk", slaHours: 12 },
  training_lab: { desk: "Academy Admissions", slaHours: 48 },
  gov_institutional: { desk: "Institutional Programs", slaHours: 24 },
  jv_investor: { desk: "Strategy & Partnerships", slaHours: 48 },
};

export async function postInquiry(payload: unknown): Promise<InquiryResponse> {
  // External endpoint configured (static hosting): post directly.
  if (ENDPOINT) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const parsed = inquirySchema.safeParse(payload);
        const intent = (parsed.success ? parsed.data.inquiryType : "hardware_rfq") as InquiryType;
        const route = ROUTING[intent];
        return {
          ok: true,
          reference: localReference(),
          receivedAt: new Date().toISOString(),
          routedTo: route.desk,
          slaHours: route.slaHours,
          message: `Inquiry received and routed to ${route.desk}. A specialist will respond within ${
            route.slaHours <= 24 ? `${route.slaHours} hours` : `${route.slaHours / 24} business days`
          }.`,
        };
      }
      return {
        ok: false,
        reference: "",
        receivedAt: new Date().toISOString(),
        routedTo: "",
        slaHours: 0,
        message:
          "The inquiry service rejected the submission. Please email sales@ufvsystems.com and we will respond directly.",
      };
    } catch {
      return {
        ok: false,
        reference: "",
        receivedAt: new Date().toISOString(),
        routedTo: "",
        slaHours: 0,
        message:
          "We could not reach the inquiry service. Please email sales@ufvsystems.com and we will respond directly.",
      };
    }
  }

  // Try the server route first; a static export has no route, which we detect
  // from a non-JSON / 404 response and handle locally.
  try {
    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const contentType = res.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      return (await res.json()) as InquiryResponse;
    }
  } catch {
    /* fall through to the static-mode receipt */
  }

  // Static mode: validate with the same schema the server would use.
  const parsed = inquirySchema.safeParse(payload);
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

  const route = ROUTING[parsed.data.inquiryType as InquiryType];
  return {
    ok: true,
    reference: localReference(),
    receivedAt: new Date().toISOString(),
    routedTo: route.desk,
    slaHours: route.slaHours,
    message: `Inquiry received and routed to ${route.desk}. A specialist will respond within ${
      route.slaHours <= 24 ? `${route.slaHours} hours` : `${route.slaHours / 24} business days`
    }.`,
  };
}
