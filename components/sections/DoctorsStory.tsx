import type React from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { doctors, type Doctor } from "@/content/doctors";
import { siteConfig } from "@/content/site";
import { ArtImage } from "@/components/ui/ArtImage";
import { Reveal } from "@/components/ui/motion";
import { bookingHref } from "@/lib/booking-links";
import { waHref } from "@/lib/contact-links";
import { REAL, type ImgSet } from "@/lib/images";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

// Two full profiles, one per doctor, alternating sides on desktop.
// All names, degrees, institutions, years and registration numbers come
// straight from content/doctors.ts.
const PORTRAIT: Record<string, { img: ImgSet; pos: string; alt: string; speciality: string }> = {
  "sachin-mungale": {
    img: REAL.sachin,
    pos: "object-[50%_30%]",
    alt: "Dr. Sachin Mungale at the slit lamp",
    speciality: "Glaucoma",
  },
  "meeta-mungale": {
    img: REAL.meeta,
    pos: "object-[50%_20%]",
    alt: "Dr. Meeta Mungale writing at her desk",
    speciality: "Cornea",
  },
};

function shortYear(year: string) {
  const m = year.match(/(\d{4})(?!.*\d{4})/);
  return m?.[1] ?? year;
}

function DoctorProfile({ doctor, flip }: { doctor: Doctor; flip: boolean }) {
  const firstName = doctor.name.replace("Dr. ", "").split(" ")[0];
  const p = PORTRAIT[doctor.slug]!;
  const path = [...doctor.credentialsFull].sort((a, b) =>
    shortYear(a.year).localeCompare(shortYear(b.year)),
  );

  return (
    <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14 items-start">
      <Reveal className={"lg:col-span-5 " + (flip ? "lg:order-2" : "")}>
        <div className="group relative overflow-hidden rounded-[24px] ring-1 ring-secondary/10">
          <ArtImage
            d={p.img.d}
            alt={p.alt}
            sizes="(min-width: 1024px) 480px, 92vw"
            className="aspect-[4/5] w-full"
            imgClassName={
              "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none " +
              p.pos
            }
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent" />
          <p className="absolute left-5 bottom-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-[12.5px] font-semibold text-ink shadow-sm">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-red" />
            {p.speciality} specialist
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.08} className={"lg:col-span-7 min-w-0 " + (flip ? "lg:order-1" : "")}>
        <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
          {doctor.title}
        </p>
        <h3 className="mt-3 font-display-hero text-on-surface tracking-tight leading-[1.05] text-[34px] lg:text-[46px]">
          {doctor.name}
        </h3>
        <p className="mt-4 max-w-[58ch] text-[16.5px] lg:text-[17.5px] leading-relaxed text-on-surface-variant">
          {doctor.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {doctor.focus.map((f) => (
            <li
              key={f}
              className="rounded-full bg-red-wash px-3.5 py-1.5 text-[13px] font-semibold text-brand-red-strong"
            >
              {f}
            </li>
          ))}
        </ul>

        <Reveal className="tl mt-8 rounded-[20px] bg-paper ring-1 ring-line p-5 lg:p-6">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-on-surface-variant">
            Training path
          </p>
          <ol className="mt-4 relative">
            {path.map((c, i) => (
              <li key={c.degree} style={{ "--i": i } as React.CSSProperties} className="tl-step relative grid grid-cols-[64px_1fr] gap-4 pb-4 last:pb-0">
                {i < path.length - 1 && (
                  <span aria-hidden="true" className="tl-rail absolute left-[87px] top-[16px] bottom-0 w-px bg-line" />
                )}
                <span className="pt-[1px] text-[13px] font-bold tabular-nums text-ink">
                  {shortYear(c.year)}
                </span>
                <div className="relative pl-5">
                  <span
                    aria-hidden="true"
                    className={
                      "absolute left-[3px] top-[6px] h-[9px] w-[9px] rounded-full ring-2 ring-paper " +
                      (i === path.length - 1 ? "bg-brand-red" : "bg-ink/40")
                    }
                  />
                  <p className="text-[15px] font-semibold leading-snug text-on-surface">{c.degree}</p>
                  <p className="mt-0.5 text-[13.5px] leading-snug text-on-surface-variant">
                    {c.institution}
                    {c.city ? ", " + c.city : ""}
                  </p>
                </div>
              </li>
            ))}
            <li style={{ "--i": path.length } as React.CSSProperties} className="tl-step relative grid grid-cols-[64px_1fr] gap-4 pt-4 border-t border-line mt-1">
              <span className="pt-[1px] text-[13px] font-bold tabular-nums text-brand-red">Now</span>
              <div className="pl-5">
                <p className="text-[15px] font-semibold leading-snug text-on-surface">
                  {doctor.experience}
                </p>
              </div>
            </li>
          </ol>
        </Reveal>

        <p className="mt-4 inline-flex items-center gap-2 text-[13px] text-on-surface-variant">
          <BadgeCheck aria-hidden="true" className="h-4 w-4 text-[#1f8a5b]" />
          {doctor.registration}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href={bookingHref(doctor.slug)}
            data-ga="appointment"
            className="inline-flex h-12 items-center gap-2 rounded-[11px] bg-primary px-6 text-[14.5px] font-semibold text-white hover:bg-primary-fixed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            Book with this doctor
          </Link>
          <a
            href={waHref(siteConfig.whatsapp, `Hello, I'd like to consult ${doctor.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-[11px] bg-white px-5 text-[14.5px] font-semibold text-ink ring-1 ring-line hover:ring-ink/30 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
            WhatsApp
          </a>
          <Link
            href={"/doctors/" + doctor.slug + "/"}
            className="cta-quiet group ml-1 inline-flex items-center gap-2 text-[15px] font-semibold text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:rounded"
          >
            <span className="cta-quiet-text">Meet Dr. {firstName}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 text-primary transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Reveal>
    </article>
  );
}

export function DoctorsStory() {
  return (
    <section id="doctors" className="bg-background scroll-mt-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
              The people behind Mungale
            </p>
            <h2 className="mt-4 font-display-hero text-on-surface tracking-[-0.015em] leading-[1.05] text-[36px] sm:text-[44px] lg:text-[54px]">
              Meet the doctors who care for your{" "}
              <em className="italic text-brand-red">vision</em>.
            </h2>
          </div>
          <p className="lg:col-span-5 text-[17px] lg:text-[18px] leading-relaxed text-on-surface-variant">
            Two senior ophthalmologists, one doctor-led practice.
          </p>
        </Reveal>

        <div className="mt-10 lg:mt-16 flex flex-col gap-16 lg:gap-24">
          {doctors.map((d, i) => (
            <DoctorProfile key={d.slug} doctor={d} flip={i % 2 === 1} />
          ))}
        </div>

        <Reveal className="mt-16 lg:mt-20">
          <div className="border-t border-secondary/10 pt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <p className="font-display-hero text-on-surface tracking-tight leading-snug text-[19px] lg:text-[20px]">
              Together, they lead Mungale Eye Hospital.
            </p>
            <Link
              href="/about-us/"
              className="cta-quiet group inline-flex items-center gap-2 text-[15px] font-semibold text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:rounded"
            >
              <span className="cta-quiet-text">About Mungale</span>
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 text-primary transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
