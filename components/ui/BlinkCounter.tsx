"use client";

import { useEffect, useState } from "react";

// About 15 blinks a minute at rest. The count starts when the page opens.
const PER_SECOND = 15 / 60;

export function BlinkCounter() {
  const [blinks, setBlinks] = useState<number | null>(null);

  useEffect(() => {
    const start = Date.now();
    const tick = () => setBlinks(Math.floor(((Date.now() - start) / 1000) * PER_SECOND));
    const id = window.setInterval(tick, 1000);
    tick();
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className="flex items-center gap-3 text-[14px] text-white/55">
      <span aria-hidden="true" className="blink-eye inline-block h-3 w-5 rounded-[50%] border-[1.5px] border-[#ff8f8f]" />
      {blinks && blinks > 1 ? (
        <span>
          Since you opened this page, you have blinked about{" "}
          <span className="font-semibold text-white tabular-nums">{blinks}</span> times.
          Every blink spreads a fresh tear film over your cornea.
        </span>
      ) : (
        <span>You blink about 15 times a minute. Every blink spreads a fresh tear film over your cornea.</span>
      )}
    </p>
  );
}
