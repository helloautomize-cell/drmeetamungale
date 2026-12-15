import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArtImage } from "@/components/ui/ArtImage";
import { REAL } from "@/lib/images";
import { VisionSim, type SimKind } from "@/components/sections/VisionSim";
import { treatments } from "@/content/treatments";
import { siteConfig } from "@/content/site";
import { telHref } from "@/lib/contact-links";
import { bookingHref } from "@/lib/booking-links";

// ─── Care panels (server-rendered) ────────────────────────────────────
// The six symptom-navigator panels for CareDiscovery. Rendered on the
// server and handed to the client tab-switcher as ready-made nodes, so
// all six panels' text lives in the server HTML (indexability) without
// adding panel-render work to client hydration.

export type CareConcern = {
  index: string;
  title: string;
  support: string;
  heading: string;
  slugs: string[];
  addresses?: string[];
  note?: string;
};

export const concerns: CareConcern[] = [
  {
    index: "01",
    title: "Blurry vision",
    // OWNER-PROVIDED support line.
    support: "Something doesn't feel as clear as it used to.",
    // OWNER-PROVIDED heading.
    heading: "Where clearer vision begins.",
    slugs: ["cataract-surgery", "optical-contact-lenses"],
  },
  {
    index: "02",
    title: "Glaucoma concerns",
    // DRAFT-COPY — navigation label only.
    support: "Questions about eye pressure or ongoing checks.",
    // DRAFT-COPY.
    heading: "Understanding eye pressure, step by step.",
    slugs: ["glaucoma-evaluation", "glaucoma-treatments"],
  },
  {
    index: "03",
    title: "Corneal problems",
    // DRAFT-COPY — navigation label only.
    support: "Irritation, injury or surface discomfort.",
    // DRAFT-COPY.
    heading: "Care for the front of your eye.",
    slugs: ["cornea-evaluation", "corneal-treatments"],
  },
  {
    index: "04",
    title: "Cataract",
    // DRAFT-COPY — navigation label only.
    support: "Clouding, glare or fading colour.",
    // DRAFT-COPY.
    heading: "When clarity starts to cloud.",
    slugs: ["cataract-surgery"],
    // Bullet: verbatim treatments.ts wording. Note: condensed from
    // treatment-details.ts cataract intro (phaco + IOL range) — meaning kept.
    addresses: ["A clouded natural lens"],
    note: "Advanced phacoemulsification, often completed in minutes, with all intraocular lens types offered.",
  },
  {
    index: "05",
    title: "Glasses & lenses",
    // DRAFT-COPY — navigation label only.
    support: "Power checks, frames and contact lenses.",
    // DRAFT-COPY.
    heading: "Seeing well, every day.",
    slugs: ["optical-contact-lenses"],
    // Bullets: verbatim treatment description/intro wording. Note: condensed
    // from treatment-details.ts optical body (range + custom fit) — kept.
    addresses: ["Myopia", "Hyperopia", "Astigmatism"],
    note: "Spectacles and contact lenses — rigid, soft, cosmetic and specialty keratoconus lenses, custom-fit for your eyes.",
  },
];

export const NOT_SURE_INDEX = 5;

// Shared tab/panel order — the client tab list and the server panels
// both derive from this single list.
export const careItems = [
  ...concerns.map((c) => ({ ...c, kind: "care" as const })),
  {
    index: "06",
    title: "Not sure where to start",
    // OWNER-PROVIDED direction.
    support: "That's okay — start with a conversation.",
    heading: "That's okay. Start with a conversation.",
    slugs: [] as string[],
    kind: "conversation" as const,
  },
];

// Shortened from VERBATIM treatments.ts descriptions — meaning preserved.
const blurbs: Record<string, string> = {
  "cataract-surgery":
    "Removes the clouded lens with advanced phaco technology, replacing it with a suitable intraocular lens.",
  "optical-contact-lenses":
    "Glasses and contact lenses correcting myopia, hyperopia and astigmatism.",
  "glaucoma-evaluation":
    "Measures eye pressure and checks optic nerve health and visual field to detect vision loss.",
  "glaucoma-treatments":
    "Eye drops, medications, laser therapy and surgical options to lower eye pressure.",
  "cornea-evaluation":
    "Assesses corneal shape, thickness and clarity to diagnose eye conditions.",
  "corneal-treatments":
    "Medication, surgery or specialised therapies for infections, injuries and conditions.",
};

// Each concern shows the same drawn street scene, rendered the way it
// can look with that problem (VisionSim). "Not sure" keeps the real
// consultation-desk photo: a person, not an effect.
const SIM: Record<number, SimKind> = { 0: "blur", 1: "glaucoma", 2: "cornea", 3: "cataract", 4: "glasses" };
const SIM_NOTE: Record<number, string> = {
  0: "Blurred vision: fine detail, like the sign, is hard to read.",
  1: "Glaucoma: side vision can fade slowly, often unnoticed.",
  2: "Corneal problems: blurry, foggy vision, like looking through misted glass.",
  3: "Cataract: faded colours, haze and glare around lights.",
  4: "The right lenses bring the scene back into focus.",
};

function ConcernImage({ index }: { index: number }) {
  const kind = SIM[index];
  return (
    <figure className="w-full shrink-0 lg:w-[44%]">
      <div className="aspect-[4/3] overflow-hidden rounded-[20px] ring-1 ring-secondary/10 shadow-[0_14px_34px_rgba(14,17,22,0.08)]">
        {kind ? (
          <VisionSim kind={kind} id={"sim-" + index} />
        ) : (
          <ArtImage
            d={REAL.consultDesk.d}
            alt="Dr. Meeta Mungale in consultation at her desk"
            sizes="(min-width: 1024px) 340px, 90vw"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-[50%_30%]"
          />
        )}
      </div>
      {kind && (
        <figcaption className="mt-2.5 text-[13px] leading-snug text-on-surface-variant">
          {SIM_NOTE[index]} A simulation; everyone&apos;s vision is different.
        </figcaption>
      )}
    </figure>
  );
}

function TreatmentRows({ slugs }: { slugs: string[] }) {
  return (
    <ul className="divide-y divide-secondary/10 border-y border-secondary/10">
      {slugs.map((slug, i) => {
        const t = treatments.find((x) => x.slug === slug)!;
        return (
          <li key={slug}>
            <Link
              href={"/treatments/" + slug + "/"}
              className="group flex items-start gap-4 lg:gap-5 py-5 lg:py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:rounded-lg"
            >
              <span
                aria-hidden="true"
                className="pt-1 text-[13px] font-bold tracking-[0.12em] text-on-surface-variant shrink-0"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[17px] lg:text-[19px] font-semibold text-on-surface group-hover:text-primary transition-colors duration-200">
                  {t.title}
                </span>
                <span className="mt-1 block text-[14px] lg:text-[15px] leading-relaxed text-on-surface-variant">
                  {blurbs[slug]}
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="mt-1.5 w-[18px] h-[18px] shrink-0 text-on-surface/30 group-hover:text-primary group-hover:translate-x-1 transition-all duration-200"
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ExploreTreatments({ slugs }: { slugs: string[] }) {
  const single = slugs.length === 1;
  return (
    <Link
      href={single ? "/treatments/" + slugs[0] + "/" : "/treatments/"}
      className="cta-quiet group mt-7 lg:mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:rounded"
    >
      <span className="cta-quiet-text">
        {single ? "Explore treatment" : "Explore all treatments"}
      </span>
      <ArrowRight
        aria-hidden="true"
        className="w-4 h-4 text-primary transition-transform duration-200 group-hover:translate-x-1"
      />
    </Link>
  );
}

function ConversationPanel() {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
      <ConcernImage index={NOT_SURE_INDEX} />
      <div className="min-w-0 flex-1">
      {/* OWNER-PROVIDED wording — navigation to conversation, never a diagnosis. */}
      <h3 className="font-display-hero text-on-surface tracking-tight leading-tight text-[26px] lg:text-[34px]">
        That&apos;s okay. Start with a conversation.
      </h3>
      <p className="mt-3 text-[15px] lg:text-[16px] leading-relaxed text-on-surface-variant max-w-lg">
        Tell our team what you&apos;re experiencing and we&apos;ll help you
        find the right place to begin.
      </p>
      <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
        <a
          href={telHref(siteConfig.phone)}
          className="cta-quiet group inline-flex items-center gap-2 text-[15px] font-semibold text-on-surface w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:rounded"
        >
          <span className="cta-quiet-text">Speak to our team</span>
          <ArrowRight
            aria-hidden="true"
            className="w-4 h-4 text-primary transition-transform duration-200 group-hover:translate-x-1"
          />
        </a>
        <Link
          href={bookingHref()} data-ga="appointment"
          className="cta-quiet group inline-flex items-center gap-2 text-[15px] font-semibold text-on-surface w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:rounded"
        >
          <span className="cta-quiet-text">Book a consultation</span>
          <ArrowRight
            aria-hidden="true"
            className="w-4 h-4 text-primary transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>
      </div>
    </div>
  );
}

export function CarePanel({ concernIndex }: { concernIndex: number }) {
  if (concernIndex === NOT_SURE_INDEX) return <ConversationPanel />;
  const c = concerns[concernIndex]!;
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
      {/* Simulated view beside the text on desktop, above it on mobile. */}
      <ConcernImage index={concernIndex} />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
          Care for this
        </p>
        <h3 className="mt-3 font-display-hero text-on-surface tracking-tight leading-tight text-[26px] lg:text-[34px]">
          {c.heading}
        </h3>
        <div className="mt-6">
          <TreatmentRows slugs={c.slugs} />
        </div>
        {c.addresses && (
          <div className="mt-7 border-t border-secondary/10 pt-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
              What this addresses
            </p>
            <ul className="mt-3 space-y-2">
              {c.addresses.map((a) => (
                <li
                  key={a}
                  className="flex items-baseline gap-2.5 text-[15px] text-on-surface"
                >
                  <span
                    aria-hidden="true"
                    className="w-1 h-1 rounded-full bg-primary shrink-0 translate-y-[-2px]"
                  />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            {c.note && (
              <p className="mt-3 text-[14px] leading-relaxed text-on-surface-variant max-w-lg">
                {c.note}
              </p>
            )}
          </div>
        )}
        <ExploreTreatments slugs={c.slugs} />
      </div>
    </div>
  );
}

// All six panels, server-rendered — passed to the client tab-switcher.
export function CarePanels() {
  return (
    <>
      {careItems.map((item, i) => (
        <CarePanel key={item.index} concernIndex={i} />
      ))}
    </>
  );
}
