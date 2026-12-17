import Link from "next/link";
import { ArrowRight, ArrowUpRight, Facebook, Instagram, Youtube } from "lucide-react";
import { ArtImage } from "@/components/ui/ArtImage";
import { Reveal } from "@/components/ui/motion";
import { IMG } from "@/lib/images";
import { siteConfig } from "@/content/site";
import { telHref } from "@/lib/contact-links";
import { bookingHref } from "@/lib/booking-links";

// ─── Footer — two layers, kept compact.
// LAYER 01: red closing band, heading left and actions right on desktop.
// LAYER 02: charcoal functional footer — brand + location | explore (two
// columns) | contact with hours and emergency numbers, then one legal row
// and the registration numbers with the VERBATIM medical disclaimer.
// Copy provenance: red-layer words + "Doctor-led eye care in Kothi,
// Vadodara." are OWNER-PROVIDED design wording (CONTENT_GAPS) —
// everything factual (address, phones, hours, links, disclaimer) verbatim.
// - Explore uses real routes only: Doctors → /about-us/ (no doctor profile
//   pages exist; full doctor info lives there), Patient Stories → Google
//   search results (no reviews page exists), rest direct.
// - No Terms page exists → Privacy Policy only. Social = the three real
//   siteConfig accounts, compact text links. No treatment list (seen above).
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Mungale+Eye+Hospital+Kothi+Vadodara";
const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=Mungale+Eye+Hospital+Vadodara+reviews";

const LINK =
  "group inline-flex items-center gap-1.5 py-1 min-h-[40px] md:min-h-0 text-[14.5px] text-white/70 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:rounded";

const explore: { label: string; href: string; external?: boolean }[] = [
  { label: "About", href: "/about-us/" },
  { label: "Doctors", href: "/doctors/" },
  { label: "Treatments", href: "/treatments/" },
  { label: "Find us on Google", href: GOOGLE_REVIEWS_URL, external: true },
  { label: "Health Insights", href: "/blog/" },
  { label: "Contact", href: "/contact-us/" },
];

export function Footer() {
  return (
    <footer>
      {/* ── Red closing band ─────────────────────────────────────────── */}
      <section className="relative bg-primary overflow-hidden">
        <ArtImage
          d={IMG.ctaRed.d}
          m={IMG.ctaRed.m}
          alt=""
          className="absolute inset-0"
          imgClassName="h-full w-full object-cover object-[right_center] max-md:object-[center_bottom]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(158,35,30,0.55)_0%,rgba(158,35,30,0.25)_60%,rgba(158,35,30,0)_100%)] md:bg-[linear-gradient(90deg,rgba(158,35,30,0.72)_0%,rgba(158,35,30,0.35)_55%,rgba(158,35,30,0)_85%)]"
        />
        <Reveal className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/85">
              Your next step
            </p>
            <h2 className="mt-3 font-display-hero text-white tracking-[-0.015em] leading-[1.02] text-[40px] sm:text-[52px] lg:text-[60px]">
              See life clearly.
            </h2>
            <p className="mt-2 text-[17px] leading-relaxed text-white/90">
              Start with a conversation.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <Link
              href={bookingHref()} data-ga="appointment"
              className="group inline-flex h-[50px] px-7 w-full sm:w-auto items-center justify-center gap-2 bg-white text-primary text-[15px] font-bold rounded-[11px] hover:bg-background transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <span>Book a consultation</span>
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
            <a
              href={telHref(siteConfig.phone)}
              className="group inline-flex items-center gap-2 text-[15px] font-semibold text-white w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:rounded"
            >
              <span className="underline underline-offset-4 decoration-white/40 group-hover:decoration-white">
                Call us
              </span>
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </a>
          </div>
        </Reveal>
      </section>

      {/* ── Functional footer ────────────────────────────────────────── */}
      <section className="bg-secondary text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-12 lg:pt-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
            {/* Brand + location */}
            <div className="sm:col-span-2 lg:col-span-4">
              <Link
                href="/"
                aria-label={siteConfig.name + " — home"}
                className="inline-block bg-background rounded-[11px] px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <img
                  src="/images/hero/httpsmungaleeyehospital-logo.svg"
                  alt={siteConfig.name + " logo"}
                  className="h-8 w-auto"
                  width={168}
                  height={70}
                  fetchPriority="low"
                />
              </Link>
              <p className="mt-4 text-[15px] font-semibold text-white">
                {siteConfig.name}
                <span className="font-normal text-white/60"> · Doctor-led eye care in Kothi, Vadodara.</span>
              </p>
              <address className="mt-2 text-[14px] leading-relaxed text-white/60 not-italic">
                2nd Floor, Vinraj Plaza, opp. Government Press, Kothi Road,
                Anandpura, Vadodara, Gujarat 390001
              </address>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-white/85 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:rounded"
              >
                <span className="underline underline-offset-4 decoration-white/25 group-hover:decoration-primary">
                  Get directions
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                />
              </a>
            </div>

            {/* Explore */}
            <nav aria-label="Explore" className="lg:col-span-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
                Explore
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-x-6">
                {explore.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className={LINK}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
                <li>
                  <Link href="/faqs/" className={LINK}>
                    What to expect
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Contact, hours, emergency */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
                Contact
              </p>
              <div className="mt-3 flex flex-col gap-y-0.5 text-[14.5px]">
                <a
                  href={telHref(siteConfig.phone)}
                  className="flex items-center min-h-[40px] md:min-h-0 py-1 text-white font-medium hover:text-primary transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:rounded"
                >
                  Appointments: {siteConfig.phone}
                </a>
                <a
                  href={telHref(siteConfig.phone2)}
                  className="flex items-center min-h-[40px] md:min-h-0 py-1 text-white font-medium hover:text-primary transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:rounded"
                >
                  Appointments: {siteConfig.phone2}
                </a>
                <a
                  href={telHref(siteConfig.landline)}
                  className="flex items-center min-h-[40px] md:min-h-0 py-1 text-white/70 hover:text-primary transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:rounded"
                >
                  Reception: {siteConfig.landline}
                </a>
                <a
                  href={"mailto:" + siteConfig.email}
                  className="flex items-center min-h-[40px] md:min-h-0 py-1 text-white/60 hover:text-primary transition-colors w-fit break-words focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:rounded"
                >
                  {siteConfig.email}
                </a>
                <p className="py-1 text-white/60">
                  {siteConfig.hours.weekdays.replace(" - ", "–")} · {siteConfig.hours.time} · Sunday{" "}
                  {siteConfig.hours.sunday.toLowerCase()}
                </p>
              </div>
              <p className="mt-2 flex flex-wrap items-center gap-x-2 text-[13.5px] text-white/60">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                Emergency contact numbers:
                <a
                  href={telHref(siteConfig.emergencyPhone)}
                  className="inline-flex items-center min-h-[40px] md:min-h-0 text-[#ff8080] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:rounded"
                >
                  {siteConfig.emergencyPhone}
                </a>
                /
                <a
                  href={telHref(siteConfig.emergencyPhone2)}
                  className="inline-flex items-center min-h-[40px] md:min-h-0 text-[#ff8080] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:rounded"
                >
                  {siteConfig.emergencyPhone2}
                </a>
              </p>
              <div className="mt-2 flex items-center gap-5">
                {[
                  { href: siteConfig.social.instagram, label: "Instagram", Icon: Instagram },
                  { href: siteConfig.social.facebook, label: "Facebook", Icon: Facebook },
                  { href: siteConfig.social.youtube, label: "YouTube", Icon: Youtube },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={siteConfig.name + " on " + label}
                    className="inline-flex items-center min-h-[40px] md:min-h-0 text-white/60 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:rounded"
                  >
                    <Icon aria-hidden="true" className="w-[18px] h-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Legal */}
          <div className="mt-10 pt-5 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-[12.5px] text-white/50">
            <p>
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved. Powered by{" "}
              <a
                href="https://www.automizemedialabs.com/"
                target="_blank"
                rel="noopener nofollow"
                className="font-semibold text-brand-red underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:rounded"
              >
                Automize Media Labs
              </a>
            </p>
            <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-1">
              {[
                { label: "Privacy Policy", href: "/privacy-policy/" },
                { label: "Medical Disclaimer", href: "/medical-disclaimer/" },
                { label: "Editorial Policy", href: "/editorial-policy/" },
                { label: "Terms of Use", href: "/terms/" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:rounded"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
          <p className="mt-3 pb-8 text-[12px] leading-relaxed text-white/55">
            Dr. Sachin Mungale, MBBS, MS (Ophthalmology), Gujarat Medical
            Council Reg. No. G-12281 · Dr. Meeta Mungale, MBBS, MS
            (Ophthalmology), DNB, Gujarat Medical Council Reg. No. G-39262. The
            information on this site is for general guidance only and is not a
            substitute for professional medical advice, diagnosis or treatment.
          </p>

          <div aria-hidden="true" className="select-none overflow-hidden">
            <p className="font-display-hero text-center leading-[0.85] tracking-tight text-white/25 text-[72px] sm:text-[100px] lg:text-[120px] -mb-5 sm:-mb-7 lg:-mb-8">
              MUNGALE
            </p>
          </div>
        </div>
      </section>
    </footer>
  );
}
