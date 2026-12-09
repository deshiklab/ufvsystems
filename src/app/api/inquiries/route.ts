import { NextResponse } from "next/server";
import { submitInquiry } from "@/lib/api";

/**
 * POST /api/inquiries
 * Phase 1: validates with the shared Zod schema and returns a mock CRM receipt.
 * Phase 2: `submitInquiry` proxies to the CRM/ticketing API — this route and
 * its contract stay as they are.
 */
export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        reference: "",
        receivedAt: new Date().toISOString(),
        routedTo: "",
        slaHours: 0,
        message: "Malformed request body.",
      },
      { status: 400 },
    );
  }

  const result = await submitInquiry(payload);
  return NextResponse.json(result, { status: result.ok ? 201 : 422 });
}
