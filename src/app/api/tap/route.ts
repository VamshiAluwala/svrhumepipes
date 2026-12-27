import { NextResponse } from "next/server";
import { sendTapEmail } from "@/lib/leads";

export const runtime = "nodejs";

const clean = (v: unknown, fallback: string) =>
  String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, 300) || fallback;

/** Logs a tap on a phone or WhatsApp link, see logTaps in lib/attribution.ts */
export async function POST(req: Request) {
  // ponytail: same-site check only, stops casual abuse; add rate limiting if fake tap emails ever appear
  const origin = req.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== req.headers.get("host")) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const kind = body?.kind;
  if (kind !== "call" && kind !== "whatsapp") {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const tap = { kind, cameFrom: clean(body.cameFrom, "Direct / unknown"), page: clean(body.page, "/") } as const;
  const email = await sendTapEmail(tap);
  console.log("[tap]", JSON.stringify({ ...tap, email })); // still in the host's logs if the email fails
  return NextResponse.json({ ok: true });
}
