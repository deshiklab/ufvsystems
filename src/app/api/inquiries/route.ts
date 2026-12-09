import { NextResponse } from "next/server";

/**
 * POST /api/inquiries
 *
 * Runtime behaviour (Node server, Vercel, Docker): validates with the shared
 * Zod schema and returns a CRM receipt via `submitInquiry`.
 *
 * Static export (GitHub Pages): there is no server, so the route is not part
 * of that build (`scripts/export-static.mjs` removes this directory before
 * exporting). The browser form posts to `NEXT_PUBLIC_INQUIRY_ENDPOINT` if
 * configured, and otherwise validates locally and issues a receipt — see
 * `src/lib/inquiryClient.ts`.
 *
 * The handler is imported lazily so this module compiles in both modes.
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

  const { submitInquiry } = await import("@/lib/api");
  const result = await submitInquiry(payload);
  return NextResponse.json(result, { status: result.ok ? 201 : 422 });
}
