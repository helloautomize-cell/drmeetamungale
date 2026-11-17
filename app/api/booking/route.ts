import { NextRequest, NextResponse } from "next/server";
import {
  readBookingValues,
  validateBooking,
  bookingWhatsappUrl,
} from "@/lib/booking";

// ─── /api/booking — no-JS fallback for the appointment form ────────────────
// The JS form builds the wa.me link itself (lib/booking.ts) and never calls
// this endpoint. A no-JS POST is validated with the same shared rules and
// 303-redirected to the identical prefilled WhatsApp link — nothing is
// emailed, stored or logged. Patient details are never logged — failures
// return a generic code only.

export const runtime = "nodejs";

// Best-effort per-IP rate limit: 5 requests per 10 minutes. In-memory only —
// resets on redeploy and is per serverless instance, so it deters casual
// floods rather than acting as hard protection.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, { count: number; reset: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || now > rec.reset) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  rec.count += 1;
  return rec.count > MAX_PER_WINDOW;
}

function str(v: FormDataEntryValue | null): string {
  return typeof v === "string" ? v.trim() : "";
}

// "today" in IST — the hospital's timezone — for the not-in-the-past check.
function todayIST(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, errors: { form: "Too many requests — please call the hospital to book." } },
      { status: 429 }
    );
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields — pretend success.
  if (str(form.get("website"))) return NextResponse.json({ ok: true });

  // Time-to-submit applies only to JS submissions that stamp it; the no-JS
  // fallback posts without the field, so a missing stamp is allowed.
  const started = Number(str(form.get("formStartedAt")));
  if (started && Date.now() - started < 3000)
    return NextResponse.json({ ok: true });

  const values = readBookingValues((k) => str(form.get(k)));
  const errors = validateBooking(values, todayIST());
  if (Object.keys(errors).length)
    return NextResponse.json({ ok: false, errors }, { status: 400 });

  // The patient's browser lands on WhatsApp with the same prefilled message
  // the JS flow opens directly.
  return NextResponse.redirect(bookingWhatsappUrl(values), 303);
}
