"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EyeDiagram, type EyePart } from "@/components/sections/EyeDiagram";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export type EyeChapter = {
  part: EyePart;
  name: string;
  eyebrow: string;
  title: string;
  accent: string;
  titleEnd: string;
  body: string;
  links: { label: string; href: string }[];
  ask: { label: string; href: string };
};

// Chapter text scrolls normally on the right; the drawing stays pinned on
// the left and follows whichever chapter is in the middle of the screen.
// With no JavaScript every chapter is still readable and the drawing
// simply shows the first one. Below lg each chapter carries its own small
// drawing instead of a pinned one.
export function EyeExplainer({ chapters }: { chapters: EyeChapter[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset["chapter"]);
            if (!Number.isNaN(i)) setActive(i);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = (i: number) => {
    const el = refs.current[i];
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3;
    window.scrollTo({ top: y });
    setActive(i);
  };

  const current = chapters[active]!;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-14">
      {/* Phones: the drawing pins under the header and follows the
          chapter being read, the same way it does on desktop. */}
      <div className="eye-pin lg:hidden sticky top-0 z-10 -mx-6 bg-ink-navy/95 px-6 pt-4 pb-3 backdrop-blur-md shadow-[0_12px_24px_-12px_rgba(0,0,0,0.6)]">
        <div className="mx-auto max-w-[420px]">
          <EyeDiagram active={current.part} />
        </div>
        <div aria-hidden="true" className="mt-2 flex gap-1.5">
          {chapters.map((c, i) => (
            <span key={c.part} className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/12">
              <span
                className={
                  "absolute inset-0 origin-left rounded-full bg-brand-red transition-transform duration-500 " +
                  (i <= active ? "scale-x-100" : "scale-x-0")
                }
              />
            </span>
          ))}
        </div>
        <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/70">
          <span className="text-[#ff8f8f] tabular-nums">{String(active + 1).padStart(2, "0")}</span> · {current.name}
        </p>
      </div>

      <div className="hidden lg:block lg:col-span-7">
        <div className="sticky top-[110px] h-[calc(100vh-150px)] max-h-[680px] min-h-[520px] flex flex-col">
          <div className="flex flex-1 min-h-0 items-center">
            <EyeDiagram active={current.part} className="max-h-full" />
          </div>

          <div role="tablist" aria-label="Parts of the eye" className="mt-6 flex items-stretch gap-1 border-t border-white/10">
            {chapters.map((c, i) => (
              <button
                key={c.part}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => goTo(i)}
                className={
                  "relative flex-1 pt-4 pb-1 text-left text-[13px] font-semibold tracking-[0.04em] transition-colors duration-300 " +
                  (i === active ? "text-white" : "text-white/45 hover:text-white/75")
                }
              >
                <span
                  aria-hidden="true"
                  className={
                    "absolute left-0 right-2 -top-px h-[2px] origin-left rounded-full bg-brand-red transition-transform duration-500 " +
                    (i === active ? "scale-x-100" : "scale-x-0")
                  }
                />
                <span className="mr-1.5 text-white/35 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5">
        {chapters.map((c, i) => (
          <article
            key={c.part}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-chapter={i}
            className={
              "flex flex-col justify-center border-t border-white/10 py-12 first:border-t-0 lg:min-h-[62vh] lg:border-t-0 lg:py-0 transition-[opacity,transform] duration-500 motion-reduce:transition-none " +
              (i === active ? "opacity-100" : "max-lg:opacity-40 max-lg:translate-y-2")
            }
          >

            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#ff8f8f]">
              {String(i + 1).padStart(2, "0")} · {c.eyebrow}
            </p>
            <h3 className="mt-4 font-display-hero text-white tracking-[-0.01em] leading-[1.08] text-[30px] sm:text-[36px] lg:text-[42px]">
              {c.title} <em className="italic text-[#ff8f8f]">{c.accent}</em>
              {c.titleEnd}
            </h3>
            <p className="mt-5 text-[17px] leading-relaxed text-white/72">{c.body}</p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-4 py-2 text-[14px] font-semibold text-white ring-1 ring-white/15 transition-colors duration-200 hover:bg-white hover:text-ink"
                  >
                    {l.label}
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={c.ask.href}
              target="_blank"
              rel="noopener noreferrer"
              data-ga-location="eye-explainer"
              className="mt-5 inline-flex w-fit items-center gap-2 text-[14.5px] font-semibold text-[#7fe0a8] hover:text-white transition-colors duration-200"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              {c.ask.label}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
