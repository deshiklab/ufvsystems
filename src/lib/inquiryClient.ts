import type { InquiryResponse } from "@/types/cms";

/**
 * Browser-side inquiry submission.
 * Posts to the internal route handler, which owns validation and (in Phase 2)
 * the CRM hand-off. Keeping this separate from `lib/api.ts` means the client
 * bundle never imports server-only code.
 */
export async function postInquiry(payload: unknown): Promise<InquiryResponse> {
  const response = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  // The route returns 201/422 with a full InquiryResponse either way.
  const data = (await response.json()) as InquiryResponse;
  return data;
}
