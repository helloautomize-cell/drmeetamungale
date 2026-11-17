import { siteConfig } from "@/content/site";
import { doctors } from "@/content/doctors";
import { waHref } from "@/lib/contact-links";

// ─── Booking — shared validation + WhatsApp handoff ────────────────────────
// One module for both callers: the contact form
// (components/sections/ContactBookingForm.tsx) validates and opens the
// wa.me link directly, and the no-JS endpoint (app/api/booking/route.ts)
// validates identically and redirects to the same link. The browser hands
// the request to WhatsApp — patient details are never emailed, stored or
// logged by this site.
// The WhatsApp number is siteConfig.whatsapp only — never re-typed here.

export interface BookingValues {
  name: string;
  mobile: string; // normalised to the 10-digit national number
  email: string; // "" when not given
  age: string; // "" when not given
  doctor: string; // doctor slug or "no-preference"
  preferredDate: string; // "YYYY-MM-DD" or ""
  preferredTime: string; // "" | "Morning" | "Evening"
  message: string; // "" when not given
  updates: boolean; // optional health-updates opt-in
  consent: boolean; // required appointment-contact consent
}

// Reads the form the same way from client FormData and server FormData.
export function readBookingValues(get: (key: string) => string): BookingValues {
  return {
    name: get("name").trim(),
    mobile: get("mobile")
      .trim()
      .replace(/[\s-]/g, "")
      .replace(/^\+91/, "")
      .replace(/^91(?=\d{10}$)/, ""),
    email: get("email").trim(),
    age: get("age").trim(),
    doctor: get("doctor").trim(),
    preferredDate: get("preferredDate").trim(),
    preferredTime: get("preferredTime").trim(),
    message: get("message").trim(),
    updates: get("updates") === "on" || get("updates") === "true",
    consent: get("consent") === "on" || get("consent") === "true",
  };
}

const DOCTOR_LABELS: Record<string, string> = Object.fromEntries(
  doctors.map((d) => [d.slug, d.name])
);

// Visible option text for the doctor select ("No preference" included).
export function doctorLabel(slug: string): string {
  return slug === "no-preference" || !slug ? "No preference" : DOCTOR_LABELS[slug] ?? "";
}

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

// Days the hospital does not consult — derived from siteConfig.hours, never
// hard-coded, so changing the hours data changes the rule.
function closedWeekdays(): number[] {
  const closed: number[] = [];
  if (/closed/i.test(siteConfig.hours.sunday)) closed.push(0);
  return closed;
}

// The union of the old client- and server-side rules — messages unchanged.
// `today` is "YYYY-MM-DD" in the caller's reference timezone (browser-local
// for the form, IST for the server endpoint).
export function validateBooking(
  v: BookingValues,
  today: string
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (v.name.length < 2 || v.name.length > 80)
    errors["name"] = "Please enter your full name.";

  if (!/^[6-9]\d{9}$/.test(v.mobile))
    errors["mobile"] = "Please enter a valid 10-digit mobile number.";

  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))
    errors["email"] = "Please enter a valid email address.";

  if (!v.doctor) errors["doctor"] = "Please choose a doctor or no preference.";
  else if (v.doctor !== "no-preference" && !DOCTOR_LABELS[v.doctor])
    errors["doctor"] = "Please choose a listed doctor.";

  if (v.age) {
    const n = Number(v.age);
    if (!Number.isInteger(n) || n < 0 || n > 120)
      errors["age"] = "Please enter a valid age.";
  }

  if (v.preferredDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v.preferredDate) || v.preferredDate < today)
      errors["preferredDate"] = "Please choose today or a later date.";
    else {
      // Midday-UTC parse keeps the weekday identical in any timezone.
      const day = new Date(v.preferredDate + "T12:00:00Z").getUTCDay();
      if (closedWeekdays().includes(day))
        errors["preferredDate"] =
          "The hospital is closed on " + DAY_NAMES[day] + "s — please pick another day.";
    }
  }

  if (
    v.preferredTime &&
    v.preferredTime !== "Morning" &&
    v.preferredTime !== "Evening"
  )
    errors["preferredTime"] = "Please choose Morning or Evening.";

  if (v.message.length > 1000)
    errors["message"] = "Please keep the message under 1000 characters.";

  if (!v.consent)
    errors["consent"] =
      "Please agree to be contacted about this appointment request.";

  return errors;
}

// ─── WhatsApp message ──────────────────────────────────────────────────────

// Free-text values can't be allowed to break the *bold* markup or inject
// their own lines — strip WhatsApp formatting chars and flatten whitespace.
function clean(s: string, max = 200): string {
  return s
    .replace(/[\r\n]+/g, " ")
    .replace(/[*_~`]/g, "")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, max);
}

function formatBookingDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const MESSAGE_CAP = 1500;

// Builds "https://wa.me/<number>?text=<message>" from validated values.
// One line per field, in form order, visible label as the *bold* label;
// empty fields are left out. The consent checkbox becomes the agreement
// line; honeypot and technical fields never appear.
export function bookingWhatsappUrl(v: BookingValues): string {
  const host = new URL(siteConfig.url).host;
  const doctor = doctorLabel(v.doctor);
  // Greets the chosen doctor, or the practice when no preference.
  const greet = v.doctor === "no-preference" || !v.doctor ? siteConfig.name : doctor;

  const lines: string[] = [
    `*Full name:* ${clean(v.name)}`,
    `*Mobile number:* +91 ${clean(v.mobile)}`,
  ];
  if (v.email) lines.push(`*Email:* ${clean(v.email)}`);
  lines.push(`*Select doctor:* ${doctor}`);
  if (v.age) lines.push(`*Age:* ${clean(v.age)}`);
  lines.push(
    `*Preferred date:* ${v.preferredDate ? formatBookingDate(v.preferredDate) : "Flexible"}`
  );
  if (v.preferredTime) lines.push(`*Preferred time:* ${v.preferredTime}`);
  if (v.message) lines.push(`*Message:* ${clean(v.message)}`);
  if (v.updates)
    lines.push("*Send me health updates by WhatsApp and SMS:* Yes");

  const text =
    `Hello ${greet}, I would like to request an appointment.` +
    "\n\n" +
    lines.join("\n") +
    "\n\nI agree to be contacted about this appointment." +
    "\nSent from " +
    host;

  return waHref(siteConfig.whatsapp, text.slice(0, MESSAGE_CAP));
}
