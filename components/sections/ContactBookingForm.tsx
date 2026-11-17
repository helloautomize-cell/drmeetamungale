"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MessageCircle } from "lucide-react";
import {
  CONSENT_LABEL,
  CONSENT_UPDATES_LABEL,
  SUCCESS_TITLE,
  SUCCESS_BODY,
  WHATSAPP_NOTE,
  contactDoctors,
  contactPhones,
  telOf,
} from "@/content/contact";
import { trackEvent } from "@/components/AnalyticsEvents";
import {
  readBookingValues,
  validateBooking,
  bookingWhatsappUrl,
} from "@/lib/booking";

// ─── ContactBookingForm ────────────────────────────────────────────────────
// Single-page consultation request. The browser validates, builds the wa.me
// link (lib/booking.ts) and opens WhatsApp with the message prefilled —
// nothing is emailed or stored server-side. Without JS the form posts to
// /api/booking, which re-validates and redirects to the same wa.me link.
// ?doctor=<slug> preselects the doctor (bookingHref links carry it).
// Consent split: required appointment-contact checkbox + optional updates
// opt-in, unchecked by default.
const fieldCls =
  "w-full bg-surface-canvas text-on-surface font-body-md text-body-md rounded-lg px-4 py-3 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-primary/40 placeholder:text-on-surface-variant";
const labelCls =
  "block text-[13px] font-bold uppercase tracking-[0.08em] text-on-surface mb-2";
const errCls = "mt-1.5 text-[13px] font-semibold text-primary-fixed";

const VALID_DOCTORS = new Set([...contactDoctors.map((d) => d.value), "no-preference"]);

// Local "today" for the date input's min — the server re-checks in IST.
function todayLocal(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function BookingFormInner() {
  const params = useSearchParams();
  const doctorParam = params.get("doctor") ?? "";
  const initialDoctor = VALID_DOCTORS.has(doctorParam) ? doctorParam : "";

  const [sent, setSent] = React.useState(false);
  const [waUrl, setWaUrl] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const sentTitleRef = React.useRef<HTMLParagraphElement>(null);
  React.useEffect(() => {
    if (sent) sentTitleRef.current?.focus();
  }, [sent]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    // Honeypot — bots fill the hidden field; ignore silently.
    if (String(data.get("website") ?? "")) return;

    const values = readBookingValues((k) => String(data.get(k) ?? ""));
    const next = validateBooking(values, todayLocal());
    setErrors(next);
    if (Object.keys(next).length) {
      const first = document.querySelector('[data-error="true"]');
      if (first instanceof HTMLElement) first.focus();
      return;
    }

    const url = bookingWhatsappUrl(values);
    // No field values in analytics — event names and placement only.
    trackEvent("whatsapp_click", { placement: "booking_form" });
    trackEvent("generate_lead", { form_type: "booking_whatsapp" });
    setWaUrl(url);
    setSent(true);

    // Open synchronously inside the handler so the user gesture carries
    // through and popup blockers stay quiet. Phones take the link in place
    // (the WhatsApp app intercepts it); desktops get a new tab, falling
    // back to in-place navigation when window.open is blocked.
    if (window.matchMedia("(pointer: coarse)").matches) {
      window.location.href = url;
    } else {
      const w = window.open(url, "_blank", "noopener,noreferrer");
      if (!w) window.location.href = url;
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate action="/api/booking/" method="post">
      {/* Honeypot — invisible to people, bots fill it and get a fake success. */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-0 h-0 overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* ── Step 01 · Your details ── */}
      <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
        Step 01 — Your details
      </p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelCls}>Full name</label>
          <input
            id="cf-name" name="name" type="text" autoComplete="name" required
            placeholder="Rahul Sharma" className={fieldCls}
            aria-invalid={Boolean(errors["name"])} aria-describedby={errors["name"] ? "cf-name-err" : undefined}
            data-error={Boolean(errors["name"])}
          />
          {errors["name"] && <p id="cf-name-err" role="alert" className={errCls}>{errors["name"]}</p>}
        </div>
        <div>
          <label htmlFor="cf-mobile" className={labelCls}>Mobile number</label>
          <div className="flex">
            <span aria-hidden="true" className="inline-flex items-center px-4 rounded-l-lg bg-surface-container text-on-surface-variant font-semibold text-[15px]">+91</span>
            <input
              id="cf-mobile" name="mobile" type="tel" autoComplete="tel" required
              inputMode="numeric" placeholder="98XXXXXXXX"
              className={fieldCls + " rounded-l-none"}
              aria-invalid={Boolean(errors["mobile"])} aria-describedby={errors["mobile"] ? "cf-mobile-err" : undefined}
              data-error={Boolean(errors["mobile"])}
            />
          </div>
          {errors["mobile"] && <p id="cf-mobile-err" role="alert" className={errCls}>{errors["mobile"]}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-email" className={labelCls}>Email <span className="font-normal normal-case tracking-normal text-on-surface-variant">(optional)</span></label>
          <input
            id="cf-email" name="email" type="email" autoComplete="email"
            placeholder="you@example.com" className={fieldCls}
            aria-invalid={Boolean(errors["email"])} aria-describedby={errors["email"] ? "cf-email-err" : undefined}
          />
          {errors["email"] && <p id="cf-email-err" role="alert" className={errCls}>{errors["email"]}</p>}
        </div>
      </div>

      {/* ── Step 02 · Your consultation ── */}
      <p className="mt-10 text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
        Step 02 — Your consultation
      </p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-doctor" className={labelCls}>Select doctor</label>
          <select
            id="cf-doctor" name="doctor" required defaultValue={initialDoctor}
            className={fieldCls + " cursor-pointer"}
            aria-invalid={Boolean(errors["doctor"])} aria-describedby={errors["doctor"] ? "cf-doctor-err" : undefined}
            data-error={Boolean(errors["doctor"])}
          >
            <option value="" disabled>Choose a doctor</option>
            {contactDoctors.map((d) => (
              <option key={d.value} value={d.value}>{d.name}</option>
            ))}
            <option value="no-preference">No preference</option>
          </select>
          {errors["doctor"] && <p id="cf-doctor-err" role="alert" className={errCls}>{errors["doctor"]}</p>}
        </div>
        <div>
          <label htmlFor="cf-age" className={labelCls}>Age <span className="font-normal normal-case tracking-normal text-on-surface-variant">(optional)</span></label>
          <input
            id="cf-age" name="age" type="number" min={0} max={120}
            placeholder="Years" className={fieldCls}
            aria-invalid={Boolean(errors["age"])} aria-describedby={errors["age"] ? "cf-age-err" : undefined}
          />
          {errors["age"] && <p id="cf-age-err" role="alert" className={errCls}>{errors["age"]}</p>}
        </div>
        {/* TODO(doctor): confirm slot times and whether to show hours. */}
        <div>
          <label htmlFor="cf-date" className={labelCls}>Preferred date <span className="font-normal normal-case tracking-normal text-on-surface-variant">(optional)</span></label>
          <input
            id="cf-date" name="preferredDate" type="date" min={todayLocal()}
            className={fieldCls + " cursor-pointer"}
            aria-invalid={Boolean(errors["preferredDate"])} aria-describedby={errors["preferredDate"] ? "cf-date-err" : undefined}
          />
          {errors["preferredDate"] && <p id="cf-date-err" role="alert" className={errCls}>{errors["preferredDate"]}</p>}
        </div>
        <div>
          <label htmlFor="cf-time" className={labelCls}>Preferred time <span className="font-normal normal-case tracking-normal text-on-surface-variant">(optional)</span></label>
          <select
            id="cf-time" name="preferredTime" defaultValue=""
            className={fieldCls + " cursor-pointer"}
            aria-invalid={Boolean(errors["preferredTime"])} aria-describedby={errors["preferredTime"] ? "cf-time-err" : undefined}
          >
            <option value="">No preference</option>
            <option value="Morning">Morning</option>
            <option value="Evening">Evening</option>
          </select>
          {errors["preferredTime"] && <p id="cf-time-err" role="alert" className={errCls}>{errors["preferredTime"]}</p>}
        </div>
      </div>

      {/* ── Step 03 · Message ── */}
      <p className="mt-10 text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
        Step 03 — Anything you&rsquo;d like us to know?
      </p>
      <div className="mt-5">
        <label htmlFor="cf-message" className={labelCls}>Message <span className="font-normal normal-case tracking-normal text-on-surface-variant">(optional)</span></label>
        <textarea
          id="cf-message" name="message" rows={4} maxLength={1000}
          placeholder="Preferred day or general query. Please do not include medical details or reports."
          className={fieldCls + " min-h-28"}
          aria-invalid={Boolean(errors["message"])} aria-describedby={errors["message"] ? "cf-message-err" : undefined}
        />
        {errors["message"] && <p id="cf-message-err" role="alert" className={errCls}>{errors["message"]}</p>}
      </div>

      {/* ── Consent + privacy ── */}
      <div className="mt-6 flex items-start gap-3">
        <input
          id="cf-consent" name="consent" type="checkbox"
          className="mt-1 w-[18px] h-[18px] accent-primary shrink-0"
          aria-invalid={Boolean(errors["consent"])} aria-describedby={errors["consent"] ? "cf-consent-err" : undefined}
        />
        <label htmlFor="cf-consent" className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
          {CONSENT_LABEL}
        </label>
      </div>
      {errors["consent"] && <p id="cf-consent-err" role="alert" className={errCls}>{errors["consent"]}</p>}
      <div className="mt-4 flex items-start gap-3">
        <input id="cf-updates" name="updates" type="checkbox" className="mt-1 w-[18px] h-[18px] accent-primary shrink-0" />
        <label htmlFor="cf-updates" className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
          {CONSENT_UPDATES_LABEL} <span className="text-on-surface-variant">(optional)</span>
        </label>
      </div>
      <p className="mt-3 font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
        Your details are used only to arrange your appointment. See our{" "}
        <Link href="/privacy-policy/" className="underline decoration-primary-fixed/60 underline-offset-2 hover:text-on-surface transition-colors">
          Privacy Policy
        </Link>
        .
      </p>

      {sent ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-[20px] ring-1 ring-secondary/10 bg-surface-canvas p-6 sm:p-7"
        >
          <p
            ref={sentTitleRef}
            tabIndex={-1}
            className="font-display-hero text-on-surface tracking-tight text-[24px] sm:text-[28px] focus:outline-none"
          >
            {SUCCESS_TITLE}
          </p>
          <p className="mt-3 font-body-md text-body-md text-on-surface-variant leading-relaxed">
            {SUCCESS_BODY}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-semibold text-[15px] px-6 py-3 rounded-full hover:bg-primary-fixed transition-colors min-h-[44px]"
            >
              Open WhatsApp again
            </a>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="text-[15px] font-semibold text-on-surface min-h-[44px] border-b border-primary-fixed/60 pb-0.5 hover:border-primary-fixed transition-colors"
            >
              Edit details
            </button>
          </div>
          <p className="mt-4 font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            No WhatsApp? Call{" "}
            <a href={telOf(contactPhones.main)} className="font-bold text-on-surface underline decoration-primary-fixed/60 underline-offset-4">
              {contactPhones.main}
            </a>
            .
          </p>
        </div>
      ) : (
        <>
          <button
            type="submit"
            className="mt-6 inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-primary text-on-primary font-semibold text-[16px] px-8 py-3.5 rounded-full hover:bg-primary-fixed transition-colors min-h-[52px]"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            Send on WhatsApp
            <span aria-hidden="true">&rarr;</span>
          </button>
          <p className="mt-3 font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            {WHATSAPP_NOTE}
          </p>
        </>
      )}
    </form>
  );
}

// useSearchParams needs a Suspense boundary under static prerendering.
export function ContactBookingForm() {
  return (
    <Suspense fallback={<div className="py-4 font-body-md text-body-md text-on-surface-variant">Loading the form…</div>}>
      <BookingFormInner />
    </Suspense>
  );
}

// ─── CopyAddressButton ─────────────────────────────────────────────────────
export function CopyAddressButton({ address }: { address: string }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard?.writeText(address).catch(() => undefined);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }}
      aria-live="polite"
      className="group inline-flex items-center gap-2 text-[15px] font-semibold text-on-surface min-h-[44px]"
    >
      <span className="border-b border-primary-fixed/60 pb-0.5 group-hover:border-primary-fixed transition-colors">
        {copied ? "Address copied" : "Copy address"}
      </span>
      <span aria-hidden="true" className="text-primary-fixed">{copied ? "✓" : "⧉"}</span>
    </button>
  );
}
