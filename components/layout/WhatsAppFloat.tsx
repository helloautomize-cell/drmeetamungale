import { siteConfig } from "@/content/site";
import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { bookingHref } from "@/lib/booking-links";
import { telHref, waHref } from "@/lib/contact-links";

const GREETING = "Hello, I would like to book an appointment at Mungale Eye Hospital.";

const label =
  "pointer-events-none mr-3 hidden translate-x-2 rounded-full bg-paper px-4 py-2 text-[14px] font-semibold text-ink opacity-0 shadow-brand-md ring-1 ring-line transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block";
const smallBtn =
  "flex h-12 w-12 items-center justify-center rounded-full shadow-[0_6px_18px_rgba(14,17,22,0.18)] transition-transform duration-200 group-hover:scale-105";

export function WhatsAppFloat() {
  return (
    <div className="fixed right-4 z-40 bottom-[calc(76px+env(safe-area-inset-bottom))] md:right-6 md:bottom-6 flex flex-col items-end gap-3">
      <Link
        href={bookingHref()}
        data-ga="appointment"
        data-ga-location="book-float"
        aria-label="Book a consultation"
        className="group hidden md:flex items-center pr-1 focus-visible:outline-none"
      >
        <span className={label}>Book a consultation</span>
        <span
          className={
            smallBtn +
            " bg-brand-red text-white group-focus-visible:ring-2 group-focus-visible:ring-primary/50"
          }
        >
          <CalendarCheck aria-hidden="true" className="h-5 w-5" />
        </span>
      </Link>
      <a
        href={telHref(siteConfig.phone)}
        data-ga-location="call-float"
        aria-label={"Call " + siteConfig.phone}
        className="group hidden md:flex items-center pr-1 focus-visible:outline-none"
      >
        <span className={label}>Call {siteConfig.phone}</span>
        <span
          className={
            smallBtn +
            " bg-white text-ink ring-1 ring-line group-focus-visible:ring-2 group-focus-visible:ring-primary/50"
          }
        >
          <Phone aria-hidden="true" className="h-5 w-5 text-brand-red" />
        </span>
      </a>
      <a
        href={waHref(siteConfig.whatsapp, GREETING)}
        target="_blank"
        rel="noopener noreferrer"
        data-ga-location="whatsapp-float"
        aria-label={"Chat on WhatsApp with " + siteConfig.name + " on " + siteConfig.whatsapp}
        className="wa-float group flex items-center"
      >
        <span className={label}>Chat with us</span>
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(18,140,74,0.35)] transition-transform duration-200 group-hover:scale-105">
          <span aria-hidden="true" className="wa-ring absolute inset-0 rounded-full bg-[#25D366]" />
          <svg
            viewBox="0 0 32 32"
            className="relative h-7 w-7"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16.04 3C8.86 3 3.02 8.83 3.02 16c0 2.3.6 4.53 1.74 6.5L3 29l6.66-1.74A13 13 0 0 0 16.04 29C23.2 29 29 23.17 29 16S23.2 3 16.04 3Zm0 23.8c-2 0-3.96-.54-5.67-1.55l-.4-.24-3.95 1.03 1.05-3.85-.26-.4A10.75 10.75 0 0 1 5.24 16c0-5.95 4.85-10.8 10.8-10.8 5.94 0 10.76 4.85 10.76 10.8 0 5.96-4.82 10.8-10.76 10.8Zm5.92-8.08c-.32-.16-1.92-.95-2.22-1.06-.3-.1-.51-.16-.73.16-.21.33-.84 1.06-1.03 1.28-.19.21-.38.24-.7.08-.33-.16-1.38-.51-2.62-1.62-.97-.87-1.62-1.94-1.81-2.27-.19-.32-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.21-.32.32-.54.1-.22.05-.4-.03-.57-.08-.16-.73-1.76-1-2.4-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.86.4-.3.33-1.14 1.11-1.14 2.7 0 1.6 1.16 3.14 1.33 3.36.16.21 2.29 3.5 5.55 4.9.78.34 1.38.54 1.86.69.78.25 1.49.21 2.05.13.63-.1 1.92-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.13-.3-.21-.62-.38Z" />
          </svg>
        </span>
      </a>
    </div>
  );
}
