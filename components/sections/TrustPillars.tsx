import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/motion";
import { CountUp } from "@/components/ui/CountUp";

type Pillar = {
  index: string;
  value: ReactNode;
  label: string;
  heading: string;
  body: string;
  img: { src: string; alt: string; pos: string; caption: string };
};

const pillars: Pillar[] = [
  {
    index: "01",
    value: <CountUp to={19} suffix="+" />,
    label: "Over 19 years of specialist eye care",
    heading: "Experience that compounds over time.",
    body: "We opened in 2007 and have grown into a referral centre for complex cornea and glaucoma cases.",
    img: {
      src: "/images/home/why-entrance.webp",
      alt: "Entrance of Mungale Eye Hospital, Kothi, Vadodara, with the signboard showing the hospital name and the names of Dr. Meeta Mungale and Dr. Sachin Mungale.",
      pos: "object-[50%_18%]",
      caption: "Mungale Eye Hospital, Kothi, Vadodara",
    },
  },
  {
    index: "02",
    value: "LVPEI",
    label: "Fellowship-trained cornea surgeon",
    heading: "Depth you can count.",
    body: "Dr. Meeta Mungale is a fellowship-trained cornea surgeon: DALK, DSEK, DMEK, PK.",
    img: {
      src: "/images/mungale/real/doctor-meeta-desk.webp",
      alt: "Dr. Meeta Mungale at her consultation desk at Mungale Eye Hospital.",
      pos: "object-[50%_20%]",
      caption: "Dr. Meeta Mungale, cornea specialist",
    },
  },
  {
    index: "03",
    value: "Glaucoma",
    label: "Fellowship-trained glaucoma surgeon",
    heading: "Care that keeps watch.",
    body: "Dr. Sachin Mungale heads our glaucoma department: complex glaucoma, trabeculectomy, glaucoma valve surgery and GATT.",
    img: {
      // Colour-corrected; a drug brand's roll-up banner behind the podium
      // was removed (originals kept outside the repo).
      src: "/images/home/dr-sachin-mungale-gonioscopy-talk.webp",
      alt: "Dr. Sachin Mungale at the Baroda Ophthalmic Society podium, presenting a talk on gonioscopy, with his title slide on the screen.",
      pos: "object-[35%_60%]",
      caption: "Dr. Sachin Mungale presenting on gonioscopy",
    },
  },
];

const LAYOUT = [
  "lg:col-span-7 min-h-[520px] lg:min-h-[560px]",
  "lg:col-span-5 min-h-[520px] lg:min-h-[560px]",
  "lg:col-span-12 min-h-[520px] lg:min-h-[440px]",
];

function PillarCard({ p, i }: { p: Pillar; i: number }) {
  const wide = i === 2;
  return (
    <Reveal delay={i * 0.08} className={"min-w-0 " + LAYOUT[i]}>
      <article
        className={
          "why-card group relative isolate flex h-full overflow-hidden rounded-[28px] ring-1 ring-white/10 " +
          (wide ? "flex-col lg:flex-row" : "flex-col")
        }
      >
        {/* Wide card: below lg the photo keeps its own 3:2 frame so the
            speaker and the slide both stay in view on phones. */}
        <div className={wide ? "relative aspect-[3/2] lg:aspect-auto lg:min-h-[300px] lg:w-[58%] lg:flex-none" : "absolute inset-0 -z-10"}>
          <Image
            src={p.img.src}
            alt={p.img.alt}
            fill
            sizes={wide ? "(min-width: 1024px) 720px, 92vw" : "(min-width: 1024px) 680px, 92vw"}
            loading="lazy"
            className={
              "object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] motion-reduce:transition-none " +
              p.img.pos
            }
          />
          {!wide && (
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1220] via-[#0b1220]/75 to-[#0b1220]/0" />
          )}
          <p className="absolute right-4 top-4 rounded-full bg-black/45 px-3 py-1.5 text-[12px] font-medium text-white/85 backdrop-blur-md">
            {p.img.caption}
          </p>
        </div>

        <div
          className={
            "relative mt-auto flex flex-col p-7 lg:p-9 " +
            (wide ? "bg-white/[0.04] lg:mt-0 lg:flex-1 lg:justify-center" : "")
          }
        >
          <div className="flex items-baseline gap-4">
            <span className="text-[12px] font-bold tracking-[0.22em] text-[#ff8f8f]">{p.index}</span>
            <span className="h-px flex-1 bg-white/15">
              <span className="why-line block h-px bg-[#ff8f8f]" />
            </span>
          </div>
          <p className="mt-4 font-display-hero text-white leading-[0.9] tracking-tight whitespace-nowrap text-[64px] lg:text-[84px]">
            {p.value}
          </p>
          <p className="mt-2 text-[15px] font-medium text-white/75">{p.label}</p>
          <h3 className="mt-6 font-display-hero text-white tracking-tight leading-tight text-[24px] lg:text-[28px]">
            {p.heading}
          </h3>
          <p className="mt-2.5 max-w-[46ch] text-[15.5px] leading-relaxed text-white/70">{p.body}</p>
        </div>
      </article>
    </Reveal>
  );
}

export function TrustPillars() {
  return (
    <section className="relative overflow-hidden bg-ink-navy">
      <div className="mx-auto max-w-site px-6 pt-16 pb-16 lg:px-gutter lg:pt-24 lg:pb-24">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#ff8f8f]">
              Why Mungale Eye Hospital
            </p>
            <h2 className="mt-4 font-display-hero text-white tracking-[-0.015em] leading-[1.04] text-[36px] sm:text-[44px] lg:text-[64px]">
              Specialist care, with the <em className="italic text-[#ff8f8f]">time</em> to explain.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {pillars.map((p, i) => (
            <PillarCard key={p.index} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
