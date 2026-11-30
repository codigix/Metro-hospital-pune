import { NextResponse } from "next/server";

// TODO: connect to the hospital's real channel (email / CRM / WhatsApp / database).
// Until then the request is validated and acknowledged only; nothing is stored.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  if (name.length < 2 || name.length > 100 || phone.length < 10 || phone.length > 20) {
    return NextResponse.json({ ok: false, error: "Invalid details" }, { status: 422 });
  }
  console.info("[enquiry] received for department:", String(body.department ?? "n/a"));
  return NextResponse.json({ ok: true });
}
