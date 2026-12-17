"use client";

import { useEffect, useState } from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Day bars run across a 7 am to 10 pm scale, so 9 am to 8 pm sits as
// a block in the middle. Sunday shows as closed.
const SCALE_START = 7;
const SCALE_END = 22;
const left = ((9 - SCALE_START) / (SCALE_END - SCALE_START)) * 100;
const width = ((20 - 9) / (SCALE_END - SCALE_START)) * 100;

export function WeekHours() {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    setToday(
      new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short" }).format(
        new Date(),
      ),
    );
  }, []);

  return (
    <div>
      <ul className="flex flex-col gap-2" aria-label="Opening hours">
        {DAYS.map((d) => {
          const closed = d === "Sun";
          const isToday = d === today;
          return (
            <li key={d} className="grid grid-cols-[44px_1fr_96px] items-center gap-3">
              <span
                className={
                  "text-[13.5px] " + (isToday ? "font-bold text-ink" : "font-medium text-on-surface-variant")
                }
              >
                {d}
              </span>
              <span className="relative h-[10px] rounded-full bg-ink/[0.06]">
                {!closed && (
                  <span
                    className={"absolute inset-y-0 rounded-full " + (isToday ? "bg-brand-red" : "bg-ink/25")}
                    style={{ left: left + "%", width: width + "%" }}
                  />
                )}
              </span>
              <span
                className={
                  "text-right text-[13px] tabular-nums " +
                  (isToday ? "font-bold text-ink" : "text-on-surface-variant")
                }
              >
                {closed ? "Closed" : "9 am – 8 pm"}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="mt-2 grid grid-cols-[44px_1fr_96px] gap-3 text-[11px] text-on-surface-variant/80">
        <span />
        <span className="flex justify-between tabular-nums">
          <span>7 am</span>
          <span>noon</span>
          <span>5 pm</span>
          <span>10 pm</span>
        </span>
        <span />
      </div>
    </div>
  );
}
