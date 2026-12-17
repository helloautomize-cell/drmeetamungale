import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Siren } from "lucide-react";
import { Reveal } from "@/components/ui/motion";
import { MapFacade } from "@/components/sections/MapFacade";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { WeekHours } from "@/components/ui/WeekHours";
import { siteConfig } from "@/content/site";
import { telHref, waHref } from "@/lib/contact-links";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Mungale+Eye+Hospital+Kothi+Vadodara";

const linkFocus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:rounded";

export function LocationBlock() {
  return (
    <section id="visit" className="bg-background scroll-mt-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
              Visit Mungale
            </p>
            <h2 className="mt-4 font-display-hero text-on-surface tracking-[-0.015em] leading-[1.05] text-[36px] sm:text-[44px] lg:text-[54px]">
              Your visit <em className="italic text-brand-red">starts here</em>.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end">
            <p className="text-[16px] lg:text-[17px] leading-relaxed text-on-surface-variant lg:text-right lg:max-w-[36ch]">
              Find us in Kothi, Vadodara. Everything you need before you
              arrive.
            </p>
            <OpenStatus tone="light" />
          </div>
        </Reveal>

        <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Reveal delay={0.06}>
              <div className="rounded-[22px] bg-paper ring-1 ring-line p-6 lg:p-7">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-on-surface-variant">
                  Hours this week
                </p>
                <div className="mt-5">
                  <WeekHours />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-[22px] bg-paper ring-1 ring-line p-6 lg:p-7">
                <div className="flex gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-wash">
                    <MapPin aria-hidden="true" className="h-[18px] w-[18px] text-brand-red" />
                  </span>
                  <div>
                    <p className="text-[16px] font-semibold text-ink">2nd Floor, Vinraj Plaza</p>
                    <p className="mt-0.5 text-[14.5px] leading-relaxed text-on-surface-variant">
                      Opposite Government Press, Kothi Road, Anandpura, Vadodara 390001
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <Link
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-[11px] bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-fixed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    Directions
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <a
                    href={telHref(siteConfig.phone)}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-[11px] bg-white px-4 text-[14px] font-semibold text-ink ring-1 ring-line hover:ring-ink/30 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    <Phone aria-hidden="true" className="h-4 w-4 text-brand-red" />
                    Call
                  </a>
                  <a
                    href={waHref(siteConfig.whatsapp, "Hello, I'd like to visit Mungale Eye Hospital.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-[11px] bg-white px-4 text-[14px] font-semibold text-ink ring-1 ring-line hover:ring-ink/30 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
                    WhatsApp
                  </a>
                </div>

                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-5 text-[14px]">
                  <div>
                    <dt className="text-on-surface-variant">Appointments</dt>
                    <dd>
                      <a href={telHref(siteConfig.phone)} className={"font-semibold text-ink hover:text-primary " + linkFocus}>
                        {siteConfig.phone}
                      </a>
                    </dd>
                    <dd>
                      <a href={telHref(siteConfig.phone2)} className={"font-semibold text-ink hover:text-primary " + linkFocus}>
                        {siteConfig.phone2}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-on-surface-variant">Reception</dt>
                    <dd>
                      <a href={telHref(siteConfig.landline)} className={"font-semibold text-ink hover:text-primary " + linkFocus}>
                        {siteConfig.landline}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="flex items-start gap-3 rounded-[16px] bg-red-wash px-5 py-4">
                <Siren aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                <p className="text-[14px] leading-relaxed text-ink">
                  <span className="font-semibold">Eye emergency?</span> Call{" "}
                  <a href={telHref(siteConfig.emergencyPhone)} className={"font-semibold underline underline-offset-2 " + linkFocus}>
                    {siteConfig.emergencyPhone}
                  </a>{" "}
                  or{" "}
                  <a href={telHref(siteConfig.emergencyPhone2)} className={"font-semibold underline underline-offset-2 " + linkFocus}>
                    {siteConfig.emergencyPhone2}
                  </a>
                  .
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="h-full">
              <MapFacade />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
