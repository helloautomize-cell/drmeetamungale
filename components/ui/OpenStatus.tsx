"use client";

import { useEffect, useState } from "react";

// Mon–Sat 09:00–20:00, Sunday closed (siteConfig.hours). The server
// renders the plain hours; the browser swaps in the live state, worked
// out in India time so it is right wherever the visitor is.
const OPEN_MIN = 9 * 60;
const CLOSE_MIN = 20 * 60;

function istNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: get("weekday"), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

function statusText(): { open: boolean; text: string } {
  const { day, minutes } = istNow();
  const sunday = day === "Sun";
  if (!sunday && minutes >= OPEN_MIN && minutes < CLOSE_MIN) {
    return { open: true, text: "Open now · until 8 pm" };
  }
  if (!sunday && minutes < OPEN_MIN) return { open: false, text: "Closed now · opens 9 am" };
  if (day === "Sat" || sunday) return { open: false, text: "Closed now · opens Monday 9 am" };
  return { open: false, text: "Closed now · opens 9 am tomorrow" };
}

export function OpenStatus({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [state, setState] = useState<{ open: boolean; text: string } | null>(null);

  useEffect(() => {
    setState(statusText());
    const id = window.setInterval(() => setState(statusText()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const shell =
    tone === "dark"
      ? "bg-white/[0.08] ring-white/[0.14] text-porcelain/80"
      : "bg-paper ring-line text-ink";

  return (
    <p className={"inline-flex items-center gap-2.5 rounded-full ring-1 px-4 py-2 w-fit " + shell}>
      <span aria-hidden="true" className="relative flex h-2 w-2">
        {state?.open && (
          <span className="pin-pulse absolute inset-0 rounded-full bg-[#3ecf8e]" />
        )}
        <span
          className={
            "relative h-2 w-2 rounded-full " +
            (state ? (state.open ? "bg-[#3ecf8e]" : "bg-iris-grey") : "bg-iris-grey")
          }
        />
      </span>
      <span className="text-[13px] font-semibold">
        {state ? state.text : "Mon to Sat · 9 am to 8 pm"}
      </span>
    </p>
  );
}
