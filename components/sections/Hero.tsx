import React from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { ArtImage } from "@/components/ui/ArtImage";
import { BrandArc } from "@/components/ui/BrandArc";
import { IMG } from "@/lib/images";
import { siteConfig } from "@/content/site";
import { telHref } from "@/lib/contact-links";
import { bookingHref } from "@/lib/booking-links";
import { OpenStatus } from "@/components/ui/OpenStatus";

// ─── Hero — static, dark, full-bleed.
// The iris artwork fills the section; a left gradient keeps porcelain
// type readable. Text fades up once, the image settles from 1.03 to 1.

const SPECIALTIES = ["Cornea", "Glaucoma", "Cataract", "Optical & Contact Lenses"];


export function Hero() {
  return (
    <section className="relative overflow-hidden -mt-[100px] lg:-mt-[136px] bg-[#111723]">
      {/* Preload the LCP artwork — React hoists these links into <head>. */}
      <link
        rel="preload" as="image" type="image/avif"
        href="/images/mungale/hero-iris-mobile.avif"
        media="(max-width: 767px)"
        fetchPriority="high"
      />
      <link
        rel="preload" as="image" type="image/avif"
        href="/images/mungale/hero-iris-desktop.avif"
        media="(min-width: 768px)"
        fetchPriority="high"
      />
      {/* Full-bleed generated iris artwork — pre-optimised multi-format,
          priority for LCP. Desktop: iris right, dark field left for the
          text; mobile: iris low, dark field on top. */}
      {/* bottom-[4%] keeps the image from being exactly viewport-sized, so
          Chrome counts it as an LCP candidate instead of a background.
          The shave lands in the dark vignette — invisible. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 bottom-[4%] animate-hero-img"
      >
        <ArtImage
          d={IMG.heroIris.d}
          m={IMG.heroIris.m}
          alt=""
          priority
          className="h-full w-full"
          imgClassName="h-full w-full object-cover object-[center_bottom] md:object-[right_center]"
        />
      </div>

      {/* Legibility gradient — heavy ink on the text side, clearing to
          the artwork. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,17,22,0.9)_0%,rgba(14,17,22,0.4)_55%,rgba(14,17,22,0)_80%)] md:bg-[linear-gradient(90deg,rgba(14,17,22,0.92)_0%,rgba(14,17,22,0.55)_42%,rgba(14,17,22,0)_68%)]"
      />
      {/* Top 140px darkening — keeps the iris's red arc from peeking out
          behind the nav pill. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[140px] bg-[linear-gradient(180deg,rgba(14,17,22,0.85)_0%,rgba(14,17,22,0)_100%)]"
      />
      {/* Bottom seam — 120px fade from the image into the section bg
          (#111723 = the artwork's own bottom colour) so the 4% LCP shave
          is invisible. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[120px] bg-[linear-gradient(180deg,rgba(17,23,35,0)_0%,#111723_100%)]"
      />

      {/* Text — top-anchored on mobile (iris sits below), vertically
          centred on desktop, clearing the fixed nav. */}
      <div
        className="animate-hero-copy relative z-10 mx-auto max-w-site px-6 lg:px-gutter min-h-[100svh] lg:min-h-[760px] lg:max-h-[1040px] flex flex-col justify-start pt-[132px] md:justify-center md:pt-[140px] md:pb-16"
      >
        <div className="max-w-[620px] flex flex-col md:block">
          <h1 className="flex items-center gap-3 text-[14px] sm:text-[15px] lg:text-[17px] font-semibold uppercase tracking-[0.2em] text-porcelain/85">
            <span aria-hidden="true" className="h-[2px] w-8 rounded-full bg-brand-red" />
            Mungale Eye Hospital
          </h1>

          <p className="mt-5 font-display-hero text-porcelain tracking-[-0.02em] text-[48px] sm:text-[64px] lg:text-[80px] xl:text-[92px] leading-[0.98]">
            Simplifying{" "}
            <span className="relative inline-block whitespace-nowrap">
              <em className="italic text-brand-red">eye care</em>
              <BrandArc className="absolute left-[12%] w-[62%] -bottom-[10px] h-[9px]" />
              .
            </span>
          </p>

          {/* Specialty line — tiny red dot separators */}
          <p className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.14em] text-porcelain/60">
            {SPECIALTIES.map((s, i) => (
              <React.Fragment key={s}>
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="w-[5px] h-[5px] rounded-full bg-brand-red"
                  />
                )}
                {s}
              </React.Fragment>
            ))}
          </p>

          {/* Doctor credibility — quiet two-line block on dark */}
          <div className="mt-7 flex items-center gap-3">
            {/* NMC-11: hero doctor avatars removed — portraits stay on
                profile/directory placements only. */}
            <div>
              <p className="text-[14.5px] leading-snug text-porcelain/80">
                Led by{" "}
                <span className="text-porcelain font-semibold">
                  Dr. Sachin Mungale &amp; Dr. Meeta Mungale
                </span>
              </p>
              <p className="mt-0.5 text-[13px] leading-snug text-porcelain/60">
                Specialist ophthalmologists · MS (Ophthalmology)
              </p>
            </div>
          </div>

          {/* CTAs — red pill + porcelain text link + quiet call link */}
          <div className="order-last mt-7 grid grid-cols-2 gap-3 md:order-none md:mt-8 md:flex md:flex-wrap md:items-center md:gap-x-6 md:gap-y-3">
            <Link
              href={bookingHref()} data-ga="appointment" data-ga-location="hero"
              className="col-span-2 inline-flex h-[54px] md:h-12 px-7 items-center justify-center gap-2 rounded-full bg-primary text-white text-[16px] md:text-[15px] font-semibold shadow-[0_8px_24px_rgba(224,58,51,0.35)] md:shadow-[0_1px_3px_rgba(14,17,22,0.28)] hover:bg-primary-fixed transition-colors duration-200"
            >
              Book a consultation
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/about-us/"
              className="cta-quiet group inline-flex items-center justify-center gap-1.5 h-12 px-1 rounded-full bg-white/[0.08] ring-1 ring-white/[0.16] text-[14.5px] md:text-[15px] font-semibold text-porcelain md:bg-transparent md:ring-0 md:rounded-none"
            >
              <span className="cta-quiet-text">Meet the doctors</span>
              <ArrowRight className="w-4 h-4 text-brand-red transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <a
              href={telHref(siteConfig.phone)}
              data-ga-location="hero"
              className="inline-flex items-center justify-center gap-1.5 h-12 rounded-full bg-white/[0.08] ring-1 ring-white/[0.16] text-[14.5px] font-semibold text-porcelain md:bg-transparent md:ring-0 md:rounded-none md:text-[14px] md:font-medium md:text-porcelain/70 hover:text-porcelain transition-colors duration-200"
            >
              <Phone className="w-4 h-4 md:w-3.5 md:h-3.5 text-brand-red md:text-current" aria-hidden="true" />
              <span className="md:hidden">Call now</span>
              <span className="hidden md:inline">{siteConfig.phone}</span>
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <OpenStatus />
            <p className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.08] ring-1 ring-white/[0.14] px-4 py-2 w-fit">
              <span
                aria-hidden="true"
                className="w-[5px] h-[5px] rounded-full bg-brand-red"
              />
              <span className="text-[13px] font-semibold text-porcelain/80">
                Serving Vadodara since 2007
              </span>
            </p>
          </div>
        </div>
      </div>

    </section>
  );
}
