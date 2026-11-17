"use client";

import React from "react";
import Link from "next/link";
import {
  TreatmentShell,
  SpecialistBlock,
  TreatmentCtaBand,
  TreatmentContactBand,
  RelatedArticles,
  RelatedAnswers,
} from "@/components/sections/TreatmentShell";
import { supportSlugsForTreatment } from "@/content/blog-support";
import { MedicalReviewByline } from "@/components/seo/MedicalReviewByline";
import { TreatmentDraftContent } from "@/components/sections/TreatmentDraftContent";
import { getTreatmentDetail } from "@/content/treatment-details";
import { siteConfig } from "@/content/site";
import { telHref } from "@/lib/contact-links";
import { bookingHref } from "@/lib/booking-links";
import { TreatmentSelectorBar, TreatmentRail, treatmentNavOrder } from "@/components/sections/TreatmentNavigator";
import { ClinicalAccordion } from "@/components/sections/ClinicalAccordion";
import { ClinicalGallery } from "@/components/sections/ClinicalGallery";
import { SafeImage } from "@/components/sections/SafeImage";
import {
  getTreatmentPage,
  pageDetails,
  pageGallery,
  type PageGroup,
} from "@/content/treatment-pages";
import { Reveal } from "@/components/ui/motion";

// ─── TreatmentGlaucomaTreatments (/treatments/glaucoma-treatments/) ───────
// Same design language as the approved pages — no new styles. Personality:
// procedural/surgical. Compact split hero → integrated rail → treatment
// options intro → 3 panels (Laser / Surgery / Congenital) with verbatim
// accordions → compact gallery → custom related + prev/next.
const SLUG = "glaucoma-treatments";

function shortCategory(slug: string): string {
  try {
    const cat = getTreatmentPage(slug).category;
    return cat.split(/[—·]/)[0]?.trim() ?? "";
  } catch {
    return "";
  }
}

function Caption({ text }: { text: string }) {
  const [head, ...rest] = text.split(" — ");
  return (
    <p className="mt-3 text-[13px] leading-snug text-on-surface-variant">
      <span className="block font-semibold text-on-surface/80">{head}</span>
      {rest.length > 0 && <span className="block capitalize">{rest.join(" — ")}</span>}
    </p>
  );
}

function Topics({ items }: { items: string[] }) {
  return (
    <ol className="mt-6 border-t border-secondary/10">
      {items.map((topic, i) => (
        <li key={topic} className="flex items-baseline gap-4 border-b border-secondary/10 py-3">
          <span aria-hidden="true" className="font-display-hero text-[13px] text-on-surface-variant w-6 shrink-0">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="font-body-md text-body-md text-on-surface">{topic}</span>
        </li>
      ))}
    </ol>
  );
}

function Panel({
  group,
  flip,
  onFail,
  failed,
}: {
  group: PageGroup;
  flip: boolean;
  onFail: (src: string) => void;
  failed: Set<string>;
}) {
  const details = pageDetails(SLUG, group.bodyKeys);
  const hasMedia = Boolean(group.image && !failed.has(group.image.src));
  return (
    <article id={"gtreat-" + group.id} className="scroll-mt-32 border-t border-secondary/10 pt-10 lg:pt-14">
      {hasMedia ? (
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
          <Reveal className={flip ? "lg:order-2" : ""}>
            <figure>
              <div className="overflow-hidden rounded-[20px] ring-1 ring-secondary/10">
                <SafeImage
                  src={group.image!.src}
                  alt={group.image!.alt}
                  sizes="(min-width: 1024px) 32vw, 90vw"
                  className="w-full aspect-[4/3] object-cover"
                  onFail={onFail}
                />
              </div>
              <Caption text={group.image!.caption} />
            </figure>
          </Reveal>
          <Reveal delay={0.08} className={flip ? "lg:order-1" : ""}>
            <span
              aria-hidden="true"
              className="block font-display-hero leading-none tracking-tight text-secondary/15 text-[64px] lg:text-[88px]"
            >
              {group.index}
            </span>
            <h3 className="mt-2 font-display-hero text-on-surface tracking-tight text-[30px] sm:text-[36px] leading-[1.08]">
              {group.title}
            </h3>
            <p className="mt-4 font-body-md text-body-md text-on-surface leading-relaxed max-w-[58ch]">
              {group.summary}
            </p>
            {group.topics && <Topics items={group.topics} />}
            {details.length > 0 && (
              <div className="mt-5 border-t border-secondary/10">
                {details.map((d) => (
                  <ClinicalAccordion key={d.title} title={d.title} body={d.body} notes={d.notes} />
                ))}
              </div>
            )}
          </Reveal>
        </div>
      ) : (
        <Reveal>
          <div className="max-w-3xl">
            <span
              aria-hidden="true"
              className="block font-display-hero leading-none tracking-tight text-secondary/15 text-[64px] lg:text-[88px]"
            >
              {group.index}
            </span>
            <h3 className="mt-2 font-display-hero text-on-surface tracking-tight text-[30px] sm:text-[36px] leading-[1.08]">
              {group.title}
            </h3>
            <p className="mt-4 font-body-md text-body-md text-on-surface leading-relaxed max-w-[58ch]">
              {group.summary}
            </p>
            {group.topics && <Topics items={group.topics} />}
            <a
              href="#gtreat-surgery"
              className="group mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-on-surface min-h-[44px]"
            >
              <span className="border-b border-primary-fixed/60 pb-0.5 group-hover:border-primary-fixed transition-colors">
                Read the surgical detail
              </span>
              <span aria-hidden="true" className="text-primary-fixed">&darr;</span>
            </a>
          </div>
        </Reveal>
      )}
    </article>
  );
}

function Related() {
  const page = getTreatmentPage(SLUG);
  return (
    <section aria-label="Continue exploring" className="border-t border-secondary/10 mt-14 lg:mt-20 pt-10 lg:pt-14">
      <Reveal>
        <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
          Continue exploring
        </p>
        <h2 className="mt-3 font-display-hero text-on-surface tracking-tight text-[28px] sm:text-[34px] leading-[1.1]">
          Other areas of eye care
        </h2>
        <div className="mt-4 border-t border-secondary/10">
          {page.related.map((slug) => {
            const target = treatmentNavOrder.find((t) => t.slug === slug);
            if (!target) return null;
            return (
              <Link
                key={slug}
                href={"/treatments/" + slug + "/"}
                className="group flex items-baseline gap-4 border-b border-secondary/10 py-5"
              >
                <span className="flex-1">
                  <span className="block text-[12px] font-bold uppercase tracking-[0.14em] text-on-surface-variant">
                    {shortCategory(slug)}
                  </span>
                  <span className="mt-1 flex items-center gap-2 font-display-hero text-[22px] lg:text-[26px] tracking-tight text-on-surface group-hover:text-primary-fixed transition-colors motion-reduce:transition-none">
                    {target.title}
                    <span aria-hidden="true" className="text-primary-fixed">&rarr;</span>
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

function PrevNext() {
  const idx = Math.max(0, treatmentNavOrder.findIndex((t) => t.slug === SLUG));
  const prev = treatmentNavOrder[(idx - 1 + treatmentNavOrder.length) % treatmentNavOrder.length];
  const next = treatmentNavOrder[(idx + 1) % treatmentNavOrder.length];
  if (!prev || !next) return null;
  return (
    <section aria-label="Previous and next treatments" className="border-t border-secondary/10 mt-14 lg:mt-20 pt-10 lg:pt-14 pb-16 lg:pb-24">
      <Reveal>
        <div className="grid sm:grid-cols-2 gap-8">
          <Link href={"/treatments/" + prev.slug + "/"} className="group block">
            <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
              Previous treatment
            </span>
            <span className="mt-3 flex items-center gap-3 font-display-hero tracking-tight leading-[1.05] text-[30px] lg:text-[40px] text-on-surface group-hover:text-primary-fixed transition-colors motion-reduce:transition-none">
              <span aria-hidden="true" className="text-primary-fixed text-[24px] lg:text-[32px]">&larr;</span>
              {prev.title}
            </span>
            <span className="mt-2 block text-[14px] text-on-surface-variant">{shortCategory(prev.slug)}</span>
          </Link>
          <Link href={"/treatments/" + next.slug + "/"} className="group block sm:text-right">
            <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
              Next treatment
            </span>
            <span className="mt-3 flex items-center gap-3 sm:justify-end font-display-hero tracking-tight leading-[1.05] text-[30px] lg:text-[40px] text-on-surface group-hover:text-primary-fixed transition-colors motion-reduce:transition-none">
              {next.title}
              <span aria-hidden="true" className="text-primary-fixed text-[24px] lg:text-[32px]">&rarr;</span>
            </span>
            <span className="mt-2 block text-[14px] text-on-surface-variant">{shortCategory(next.slug)}</span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

export function TreatmentGlaucomaTreatments() {
  const page = getTreatmentPage(SLUG);
  const gallery = pageGallery(SLUG);
  const [failed, setFailed] = React.useState<Set<string>>(new Set());
  const markFailed = React.useCallback((src: string) => {
    setFailed((prev) => (prev.has(src) ? prev : new Set(prev).add(src)));
  }, []);
  const heroOk = !failed.has(page.heroImage.src);
  const overlapOk = Boolean(page.heroImage.overlapSrc && !failed.has(page.heroImage.overlapSrc!));

  return (
    <TreatmentShell current={page.title} slug="glaucoma-treatments">
      <section className="overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 pt-4 lg:pt-6 pb-10 lg:pb-14">
          <div className={"grid gap-8 lg:gap-12 items-center w-full " + (heroOk ? "lg:grid-cols-2" : "max-w-3xl")}>
            <Reveal>
              <p className="mt-4 lg:mt-6 text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
                {page.category}
              </p>
              <h1 className="mt-3 font-display-hero text-on-surface tracking-[-0.015em] leading-[1.04] text-[42px] sm:text-[56px] lg:text-[64px]">
                {page.title}
              </h1>
              <p className="mt-5 max-w-[52ch] font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                {page.intro}
              </p>
              <MedicalReviewByline
                reviewedBy={getTreatmentDetail(SLUG)?.reviewedBy}
                reviewedOn={getTreatmentDetail(SLUG)?.reviewedOn}
              />
              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
                <Link
                  href={bookingHref()} data-ga="appointment"
                  className="inline-flex items-center gap-2 bg-primary text-on-primary font-semibold text-[15px] px-6 py-3 rounded-full hover:bg-primary-fixed transition-colors motion-reduce:transition-none min-h-[44px]"
                >
                  Book a consultation
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <a
                  href={telHref(siteConfig.phone)}
                  className="group inline-flex items-center gap-2 text-[15px] font-semibold text-on-surface min-h-[44px]"
                >
                  <span className="border-b border-primary-fixed/60 pb-0.5 group-hover:border-primary-fixed transition-colors">
                    Call {siteConfig.phone}
                  </span>
                </a>
                <Link
                  href="/treatments/"
                  className="group inline-flex items-center gap-2 text-[15px] font-semibold text-on-surface-variant min-h-[44px]"
                >
                  <span className="border-b border-secondary/30 pb-0.5 group-hover:border-on-surface-variant transition-colors">
                    Back to all treatments
                  </span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </Reveal>
            {heroOk && (
              <Reveal delay={0.1} className="relative">
                <div className="overflow-hidden rounded-[20px] ring-1 ring-secondary/10">
                  <SafeImage
                    src={page.heroImage.src}
                    alt={page.heroImage.alt}
                    width={700}
                    height={525}
                    sizes="(min-width: 1024px) 44vw, 90vw"
                    className="w-full h-[320px] sm:h-[420px] lg:h-[480px] object-cover"
                    onFail={markFailed}
                    eager
                  />
                </div>
                {overlapOk && (
                  <div className="absolute -bottom-8 -left-4 sm:-left-8 w-[42%] overflow-hidden rounded-[16px] ring-1 ring-secondary/10 shadow-xl bg-background">
                    <SafeImage
                      src={page.heroImage.overlapSrc!}
                      alt={page.heroImage.overlapAlt ?? ""}
                      width={400}
                      height={400}
                      sizes="(min-width: 1024px) 16vw, 38vw"
                      className="w-full aspect-square object-cover"
                      onFail={markFailed}
                    />
                  </div>
                )}
                <div className="mt-12 flex items-baseline justify-between gap-6">
                  <Caption text={page.heroImage.caption} />
                  <p className="shrink-0 text-right text-[12px] font-bold uppercase tracking-[0.18em] text-on-surface-variant">
                    Glaucoma care · 3 panels
                  </p>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      <SpecialistBlock slug={SLUG} />

      <TreatmentDraftContent slug={SLUG} />

      <TreatmentSelectorBar activeSlug={SLUG} />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12">
          <TreatmentRail activeSlug={SLUG} />
          <div className="min-w-0">
            <Reveal>
              <div className="pt-6 lg:pt-10">
                <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
                  Glaucoma treatment options
                </p>
                <h2 className="mt-3 font-display-hero text-on-surface tracking-tight text-[32px] sm:text-[44px] leading-[1.06]">
                  Drops first, then laser
                  <br />
                  or surgery when needed.
                </h2>
                <p className="mt-4 max-w-[62ch] font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  Three panels of care — laser procedures, surgery, and the
                  surgical approaches for congenital glaucoma. Content groupings
                  only; no one path suits every eye.
                </p>
                <hr className="mt-8 border-secondary/10" />
              </div>
            </Reveal>

            <div className="space-y-12 lg:space-y-16 mt-10 lg:mt-14">
              {(page.groups ?? []).map((group, i) => (
                <Panel
                  key={group.id}
                  group={group}
                  flip={i % 2 === 1}
                  onFail={markFailed}
                  failed={failed}
                />
              ))}
            </div>

            <TreatmentCtaBand />

            <section aria-label="Treatment gallery" className="border-t border-secondary/10 mt-14 lg:mt-20 pt-10 lg:pt-14">
              <Reveal>
                <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
                  A closer look
                </p>
                <h2 className="mt-3 font-display-hero text-on-surface tracking-tight text-[28px] sm:text-[36px] leading-[1.1]">
                  The lasers, up close.
                </h2>
              </Reveal>
              <div className="mt-6">
                <ClinicalGallery
                  images={gallery.filter((g) => !failed.has(g.src))}
                  leadAspect="aspect-[16/10]"
                />
              </div>
            </section>

            <Related />
            <RelatedArticles
              slugs={[
                // Published 2.3, 2.5 + pillar first; existing picks fill
                // remaining slots (max 3 total).
                ...new Set([
                  ...supportSlugsForTreatment("glaucoma-treatments"),
                  "glaucoma-treatment-options-drops-laser-surgery",
                  "ahmed-glaucoma-valve-surgery",
                ]),
              ].slice(0, 3)}
            />
            <RelatedAnswers path="/treatments/glaucoma-treatments/" />
            <TreatmentContactBand />
            <PrevNext />
          </div>
        </div>
      </div>
      <div className="h-4" />
    </TreatmentShell>
  );
}
