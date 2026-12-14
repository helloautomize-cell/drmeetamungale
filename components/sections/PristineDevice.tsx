import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/motion";
import { bookingHref } from "@/lib/booking-links";
import { WidefieldArt } from "@/components/sections/WidefieldArt";

// ─── Pristine 5.0 (widefield fundus camera) — new-equipment band.
// Sits directly after "Why Mungale Eye Hospital". The picture is a labelled drawing of
// the retina that marks a standard field of view against the wider one
// this camera takes in, so it explains the device rather than showing a
// stand-in.

// NMC-06: "First installation in Vadodara" badge removed — unverifiable
// superlative claim under the NMC advertising guidelines.

const BULLETS = [
  "20-megapixel high-resolution imaging",
  "Wide field of view that reaches the peripheral retina",
  "A patient report you can scan and keep",
];

export function PristineDevice() {
  return (
    <section className="bg-porcelain border-t border-line">
      <div className="mx-auto max-w-site px-6 py-16 lg:px-gutter lg:py-24">
        <div
          className={
            "grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16"
          }
        >
          <Reveal className="min-w-0">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brand-red-strong">
              New at Mungale Eye Hospital
            </p>
            <h2 className="mt-4 font-display-hero text-ink tracking-[-0.015em] leading-[1.05] text-[36px] sm:text-[44px] lg:text-[54px]">
              A wider view of the back of your eye.
            </h2>
            <p className="mt-5 text-[16px] lg:text-[17px] leading-relaxed text-ink-soft">
              Mungale Eye Hospital now offers the Pristine 5.0 widefield
              fundus camera by Remidio. In a few seconds it captures a
              high-resolution colour image of the retina, the
              light-sensitive layer at the back of the eye, covering a
              wider area than a standard fundus camera. This helps your
              doctor examine the retina and explain the findings to you on
              screen.
            </p>
            <ul className="mt-6 space-y-2.5">
              {BULLETS.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 text-[15px] leading-relaxed text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[9px] h-[5px] w-[5px] shrink-0 rounded-full bg-brand-red"
                  />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={bookingHref()} data-ga="appointment"
                className="inline-flex h-12 px-7 items-center gap-2 rounded-full bg-primary text-white text-[15px] font-semibold shadow-[0_1px_3px_rgba(14,17,22,0.28)] hover:bg-primary-fixed transition-colors duration-200"
              >
                Book an eye check-up
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/blog/diabetic-retinopathy-symptoms-screening-stages-treatment/"
                className="cta-quiet group inline-flex items-center gap-1.5 h-12 px-1 text-[15px] font-semibold text-ink"
              >
                <span className="cta-quiet-text">
                  Read about diabetic retinopathy
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 text-brand-red-strong transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="wf-figure min-w-0 order-first lg:order-none">
            <figure className="relative mx-auto max-w-[520px]">
              <div className="rounded-full bg-[radial-gradient(circle,rgba(224,58,51,0.10),rgba(224,58,51,0)_70%)] p-4">
                <div className="relative aspect-square">
                  <WidefieldArt />
                  {[
                    ["Optic disc", "left-[77%] top-[36.4%]", ""],
                    ["Macula", "left-[29%] top-[68%]", ""],
                    ["Standard view", "left-[51.8%] top-[27.7%]", "dark"],
                    ["Peripheral retina", "left-[50%] top-[88%]", ""],
                  ].map(([label, pos, tone]) => (
                    <span
                      key={label}
                      className={
                        "absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-semibold shadow-brand-sm " +
                        (tone === "dark" ? "bg-ink/85 text-white " : "bg-paper/95 text-ink ") +
                        pos
                      }
                    >
                      {label}
                    </span>
                  ))}
                  <span className="absolute right-[-2%] top-[4%] rounded-full bg-brand-red-strong px-3.5 py-1.5 text-[12.5px] font-semibold text-white shadow-brand-md">
                    Widefield view
                  </span>
                </div>
              </div>
              <figcaption className="mt-3 text-center text-[12px] text-ink-soft">
                Illustration of a right eye retina, simplified and not to scale
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
