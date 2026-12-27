import { NextResponse } from "next/server";
import { sendTapEmail, tapNames, type TapKind } from "@/lib/leads";
import { sameSite } from "@/lib/sameSite";

export const runtime = "nodejs";

const clean = (v: unknown, fallback: string) =>
  String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, 300) || fallback;

/** Logs a call, WhatsApp or directions tap, or a lost price check, see logTaps in lib/attribution.ts */
export async function POST(req: Request) {
  // ponytail: same-site check only, stops casual abuse; add rate limiting if fake tap emails ever appear
  if (!sameSite(req)) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const kind = body?.kind;
  if (typeof kind !== "string" || !Object.hasOwn(tapNames, kind)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const tap = {
    kind: kind as TapKind,
    cameFrom: clean(body.cameFrom, "Direct / unknown"),
    page: clean(body.page, "/"),
    detail: clean(body.detail, ""),
  };
  const email = await sendTapEmail(tap);
  console.log("[tap]", JSON.stringify({ ...tap, email })); // still in the host's logs if the email fails
  return NextResponse.json({ ok: true });
}
