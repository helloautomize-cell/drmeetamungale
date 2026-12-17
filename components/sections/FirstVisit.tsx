import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/motion";
import { siteConfig } from "@/content/site";
import { waHref } from "@/lib/contact-links";
import { bookingHref } from "@/lib/booking-links";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { CarryIcon, type CarryKind } from "@/components/icons/CarryIcon";

// ─── First visit — listen, look, plan, follow up.
// Four illustrated stops on one line. The line draws itself, stop by
// stop, as the section comes into view; on small screens the stops stack
// along a vertical line. Example content in the drawings is labelled as such.

const INK = "#0e1116";
const RED = "#e03a33";
const WASH = "#fbedeb";

function ListenArt() {
  return (
    <svg viewBox="0 0 240 170" fill="none" aria-hidden="true" className="h-full w-full">
      <circle cx="120" cy="88" r="70" fill={WASH} />
      <g className="fv-pop" style={{ animationDelay: "0.1s" }}>
        <rect x="14" y="26" width="150" height="34" rx="17" fill="#fff" stroke={INK} strokeOpacity="0.18" />
        <text x="30" y="48" fontSize="13.5" fill={INK} fontFamily="inherit">Blurry while reading</text>
      </g>
      <g className="fv-pop" style={{ animationDelay: "0.5s" }}>
        <rect x="56" y="68" width="148" height="34" rx="17" fill="#fff" stroke={INK} strokeOpacity="0.18" />
        <text x="72" y="90" fontSize="13.5" fill={INK} fontFamily="inherit">for about 6 months</text>
      </g>
      <g className="fv-pop" style={{ animationDelay: "0.9s" }}>
        <rect x="132" y="112" width="92" height="48" rx="8" fill="#fff" stroke={RED} strokeOpacity="0.5" />
        <path d="M142 126 H212 M142 136 H204 M142 146 H192" stroke={INK} strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      </g>
      <path d="M124 106 C128 118 130 124 132 128" stroke={RED} strokeWidth="1.5" strokeDasharray="3 4" />
    </svg>
  );
}

function LookArt() {
  return (
    <svg viewBox="0 0 240 170" fill="none" aria-hidden="true" className="h-full w-full">
      <circle cx="120" cy="88" r="70" fill={WASH} />
      <rect x="24" y="26" width="80" height="118" rx="8" fill="#fff" stroke={INK} strokeOpacity="0.18" />
      <text x="64" y="60" fontSize="26" fontWeight="700" fill={INK} textAnchor="middle">E</text>
      <text x="64" y="86" fontSize="16" fontWeight="700" fill={INK} letterSpacing="3" textAnchor="middle">FP</text>
      <text x="64" y="107" fontSize="11" fontWeight="700" fill={INK} letterSpacing="3" textAnchor="middle">TOZ</text>
      <text x="64" y="124" fontSize="8" fontWeight="700" fill={INK} letterSpacing="3" textAnchor="middle">LPED</text>
      <g>
        {["Vision", "Pressure", "Cornea", "Retina"].map((label, i) => (
          <g key={label} className="fv-pop" style={{ animationDelay: `${0.2 + i * 0.3}s` }}>
            <rect x="120" y={26 + i * 31} width="106" height="25" rx="12.5" fill="#fff" stroke={INK} strokeOpacity="0.14" />
            <circle cx="133" cy={38.5 + i * 31} r="6" fill={RED} />
            <path d={`M130.2 ${38.5 + i * 31} l2 2 l3.8 -4`} stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <text x="146" y={43 + i * 31} fontSize="13" fill={INK}>{label}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

function PlanArt() {
  return (
    <svg viewBox="0 0 240 170" fill="none" aria-hidden="true" className="h-full w-full">
      <circle cx="120" cy="88" r="70" fill={WASH} />
      <circle cx="26" cy="88" r="10" fill={INK} />
      <path className="fv-draw" d="M36 88 C76 88 82 38 136 38" stroke={INK} strokeOpacity="0.45" strokeWidth="2" />
      <path className="fv-draw" d="M36 88 H136" stroke={RED} strokeWidth="2.5" />
      <path className="fv-draw" d="M36 88 C76 88 82 138 136 138" stroke={INK} strokeOpacity="0.45" strokeWidth="2" />
      {[
        ["A", 38],
        ["B", 88],
        ["C", 138],
      ].map(([l, y]) => (
        <g key={l as string} className="fv-pop" style={{ animationDelay: "0.8s" }}>
          <rect x="138" y={(y as number) - 16} width="88" height="32" rx="16" fill="#fff" stroke={l === "B" ? RED : INK} strokeOpacity={l === "B" ? 1 : 0.2} />
          <text x="182" y={(y as number) + 5} fontSize="13.5" fontWeight="600" fill={INK} textAnchor="middle">{"Option " + l}</text>
        </g>
      ))}
    </svg>
  );
}

function FollowArt() {
  return (
    <svg viewBox="0 0 240 170" fill="none" aria-hidden="true" className="h-full w-full">
      <circle cx="120" cy="88" r="70" fill={WASH} />
      <rect x="62" y="34" width="116" height="104" rx="10" fill="#fff" stroke={INK} strokeOpacity="0.18" />
      <rect x="62" y="34" width="116" height="22" rx="10" fill={RED} />
      <rect x="62" y="46" width="116" height="10" fill={RED} />
      <circle cx="86" cy="34" r="3" fill="#fff" />
      <circle cx="154" cy="34" r="3" fill="#fff" />
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 76 + (i % 4) * 26;
        const y = 70 + Math.floor(i / 4) * 22;
        const mark = i === 1 || i === 6 || i === 11;
        return (
          <g key={i}>
            <rect x={x - 8} y={y - 7} width="16" height="14" rx="4" fill={mark ? WASH : "#f4f2ee"} />
            {mark && (
              <path className="fv-draw" d={`M${x - 4} ${y} l3 3 l6 -6`} stroke={RED} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            )}
          </g>
        );
      })}
    </svg>
  );
}

const STEPS = [
  {
    num: "01",
    title: "You talk. We listen.",
    body: "Your symptoms, your history, the medicines you take and what worries you. The doctor hears it all before anything is examined.",
    note: "Example only",
    Art: ListenArt,
  },
  {
    num: "02",
    title: "A careful look.",
    body: "Vision and power, eye pressure, a slit-lamp examination, and scans or retinal photos when they are needed. All done in-house.",
    note: "Example readings",
    Art: LookArt,
  },
  {
    num: "03",
    title: "Your plan, in plain words.",
    body: "What we found, what it means and every option, explained openly. Nothing is rushed, and you can take time to think it over.",
    note: "Every option explained",
    Art: PlanArt,
  },
  {
    num: "04",
    title: "We stay with you.",
    body: "Whether it is a procedure, medication or monitoring, follow-up visits are scheduled so your progress is tracked.",
    note: "Follow-ups planned with you",
    Art: FollowArt,
  },
];

const BRING: { kind: CarryKind; text: string }[] = [
  { kind: "glasses", text: "Your current glasses and contact lenses" },
  { kind: "medicines", text: "A list of the medicines and eye drops you use" },
  { kind: "reports", text: "Earlier eye reports or prescriptions" },
  { kind: "companion", text: "Someone to accompany you, in case drops are used to widen your pupils" },
];

export function FirstVisit() {
  return (
    <section className="bg-porcelain">
      <div className="mx-auto max-w-site px-6 py-16 lg:px-gutter lg:py-24">
        <Reveal className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brand-red-strong">
            First visit?
          </p>
          <h2 className="mt-4 font-display-hero text-ink tracking-[-0.015em] leading-[1.05] text-[36px] sm:text-[44px] lg:text-[58px]">
            Four steps, <em className="italic text-brand-red">no</em> surprises.
          </h2>
          <p className="mt-4 text-[17px] lg:text-[18px] leading-relaxed text-ink-soft">
            Here is what happens from the moment you sit down with one of our
            doctors.
          </p>
        </Reveal>

        <Reveal className="fv-path relative mt-14 lg:mt-20">
          <div aria-hidden="true" className="fv-rail absolute left-[27px] top-4 bottom-4 w-px bg-[repeating-linear-gradient(180deg,#e03a33_0_6px,transparent_6px_14px)] lg:hidden" />

          <ol className="relative grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((s, i) => (
              <li
                key={s.num}
                className="reveal fv-step relative pl-16 lg:pl-0"
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                <span className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full bg-paper text-[14px] font-bold tracking-[0.14em] text-brand-red-strong ring-1 ring-line shadow-brand-sm lg:hidden">
                  {s.num}
                </span>
                <div aria-hidden="true" className="mb-6 hidden items-center lg:flex">
                  <span className="h-3 w-3 shrink-0 rounded-full bg-brand-red ring-[5px] ring-red-wash" />
                  {i < STEPS.length - 1 && (
                    <span
                      className="fv-seg ml-3 -mr-6 h-[2px] flex-1 bg-[repeating-linear-gradient(90deg,#e03a33_0_6px,transparent_6px_13px)]"
                      style={{ transitionDelay: `${0.3 + i * 0.35}s` }}
                    />
                  )}
                </div>
                <figure className="overflow-hidden rounded-[24px] bg-paper ring-1 ring-line shadow-[0_12px_32px_rgba(14,17,22,0.06)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(14,17,22,0.1)]">
                  <div className="aspect-[24/17] px-3 py-4">
                    <s.Art />
                  </div>
                  <figcaption className="flex items-center gap-2 border-t border-line bg-porcelain/60 px-5 py-3 text-[14px] font-medium text-ink-soft">
                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" />
                    {s.note}
                  </figcaption>
                </figure>
                <p className="mt-7 hidden text-[13px] font-bold tracking-[0.18em] text-brand-red-strong tabular-nums lg:block">
                  STEP {s.num}
                </p>
                <h3 className="mt-4 lg:mt-2 font-display-hero text-ink tracking-tight leading-[1.15] text-[25px] lg:text-[27px]">
                  {s.title}
                </h3>
                <p className="mt-3 text-[16.5px] leading-relaxed text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mt-16 lg:mt-20">
          <div className="grid grid-cols-1 gap-8 rounded-[28px] bg-paper p-7 ring-1 ring-line lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10">
            <div className="lg:col-span-8">
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-brand-red-strong">
                Things to carry
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {BRING.map((b, i) => (
                  <li
                    key={b.kind}
                    className="flex items-center gap-4 rounded-[18px] bg-white p-3.5 pr-4 ring-1 ring-line text-[15.5px] leading-snug text-ink"
                    style={{ transitionDelay: `${i * 0.08}s` }}
                  >
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] bg-porcelain ring-1 ring-line text-ink">
                      <CarryIcon kind={b.kind} className="h-9 w-9" />
                    </span>
                    {b.text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href={bookingHref()}
                data-ga="appointment"
                data-ga-location="first-visit"
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 text-[15px] font-semibold text-white hover:bg-primary-fixed transition-colors duration-200"
              >
                Book your first visit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={waHref(siteConfig.whatsapp, "Hello, I would like to book my first visit at Mungale Eye Hospital.")}
                target="_blank"
                rel="noopener noreferrer"
                data-ga-location="first-visit"
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 text-[15px] font-semibold text-ink ring-1 ring-ink/15 hover:ring-[#25D366] hover:text-[#128c4a] transition-colors duration-200"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
                Ask on WhatsApp
              </a>
            </div>
          </div>
          <Link
            href="/faqs/"
            className="cta-quiet group mt-6 inline-flex w-fit items-center gap-2 text-[15px] font-semibold text-ink"
          >
            <span className="cta-quiet-text">More questions answered</span>
            <ArrowRight
              aria-hidden="true"
              className="w-4 h-4 text-brand-red-strong transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
