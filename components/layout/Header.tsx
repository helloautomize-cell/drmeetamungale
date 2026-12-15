"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Menu, X, CalendarDays, ArrowUpRight, Phone, Mail, Clock, ChevronRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { telHref, waHref } from "@/lib/contact-links";
import { TreatmentIcon } from "@/components/icons/TreatmentIcon";
import { bookingHref } from "@/lib/booking-links";
import { treatments } from "@/content/treatments";
import { MobileNavDrawer } from "@/components/layout/MobileNavDrawer";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

// ─── Header (Phase 2 — flagship spec §4.1) ────────────────────────────
// Ink-navy utility strip (phone · email · hours · emergency + text-size
// toggle) that collapses after 40px of scroll. Below it, a floating
// glass pill: porcelain 72%, blur(16px) saturate(140%), hairline border,
// 80→64px shrink + logo scale on scroll, hides on scroll-down and returns
// on scroll-up. Treatments gets a two-column mega-menu with a feature
// card; every other page is a plain top-level link. Right cluster: Call
// icon + primary CTA. Mobile drawer unchanged.
function MicroChevron({ open }: { open: boolean }) {
  return (
    <svg
      className={
        "w-[9px] h-[6px] transition-transform duration-200 " +
        (open ? "rotate-180" : "")
      }
      viewBox="0 0 9 6"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 1.2 4.5 4.6 8 1.2"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// A / A+ text-size toggle — root font-size 100% ↔ 112.5%, persisted.
function useTextSize() {
  const [large, setLarge] = useState(false);
  useEffect(() => {
    const saved = window.localStorage.getItem("meh-text-scale");
    if (saved === "large") {
      setLarge(true);
      document.documentElement.style.fontSize = "112.5%";
    }
  }, []);
  const toggle = () => {
    setLarge((v) => {
      const next = !v;
      document.documentElement.style.fontSize = next ? "112.5%" : "";
      window.localStorage.setItem("meh-text-scale", next ? "large" : "normal");
      return next;
    });
  };
  return { large, toggle };
}

const TREATMENT_GROUPS: { label: string; slugs: string[] }[] = [
  { label: "Cornea", slugs: ["cornea-evaluation", "corneal-treatments"] },
  { label: "Glaucoma", slugs: ["glaucoma-evaluation", "glaucoma-treatments"] },
  { label: "Cataract", slugs: ["cataract-surgery"] },
  { label: "Vision correction", slugs: ["optical-contact-lenses", "lasik-laser-vision-correction"] },
];

function TreatmentsMegaMenu({ onNavigate }: { onNavigate: () => void }) {
  const columns = [TREATMENT_GROUPS.slice(0, 2), TREATMENT_GROUPS.slice(2)];
  return (
    <div className="w-[min(860px,calc(100vw-3rem))] overflow-hidden rounded-[28px] border border-line bg-paper shadow-[0_24px_60px_rgba(14,17,22,0.16)]">
      <div className="grid grid-cols-[1fr_1fr_250px]">
        {columns.map((groups, ci) => (
          <div key={ci} className={"p-4 " + (ci === 0 ? "border-r border-line" : "")}>
            {groups.map((g) => (
              <div key={g.label} className="mb-2 last:mb-0">
                <p className="px-3 pt-2 pb-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-red-strong">
                  {g.label}
                </p>
                {g.slugs.map((slug) => {
                  const t = treatments.find((x) => x.slug === slug);
                  if (!t) return null;
                  return (
                    <Link
                      key={slug}
                      href={"/treatments/" + slug + "/"}
                      onClick={onNavigate}
                      className="group flex items-start gap-3.5 rounded-2xl px-3 py-2.5 transition-colors duration-150 hover:bg-porcelain focus-visible:bg-porcelain focus-visible:outline-none"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-paper text-ink ring-1 ring-line transition-all duration-200 group-hover:-translate-y-0.5 group-hover:ring-brand-red/40 group-hover:shadow-brand-md">
                        <TreatmentIcon slug={slug} className="h-8 w-8" />
                      </span>
                      <span className="min-w-0 pt-0.5">
                        <span className="flex items-center gap-1 text-[15px] font-semibold text-ink transition-colors duration-150 group-hover:text-brand-red-strong">
                          {t.title}
                          <ChevronRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100" />
                        </span>
                        <span className="mt-0.5 block text-[13px] leading-snug text-ink-soft line-clamp-2">
                          {t.description}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        ))}

        <div className="flex flex-col justify-start bg-ink-navy p-6 text-white">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ff8f8f]">
              Not sure where to start?
            </p>
            <p className="mt-3 font-display-hero text-[24px] leading-[1.15]">
              Tell us what you notice. We&apos;ll guide you to the right doctor.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href={bookingHref()}
              data-ga="appointment"
              onClick={onNavigate}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary text-[14px] font-semibold text-white transition-colors hover:bg-primary-fixed"
            >
              Book a consultation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={waHref(siteConfig.whatsapp, "Hello, I would like to know which treatment is right for me.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onNavigate}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full text-[14px] font-semibold text-white ring-1 ring-white/25 transition-colors hover:bg-white hover:text-ink"
            >
              <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
              Ask on WhatsApp
            </a>
            <Link
              href="/treatments/"
              onClick={onNavigate}
              className="mt-1 text-center text-[13px] font-medium text-white/65 hover:text-white"
            >
              See all treatments →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [stripGone, setStripGone] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const { large, toggle } = useTextSize();

  // Auto-hide on scroll down (past 160px), return on scroll up or near
  // top. Utility strip collapses after 40px. rAF-throttled.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 24);
      setStripGone(y > 40);
      if (y > 160 && y > lastY + 4) setHidden(true);
      else if (y < lastY - 4 || y <= 160) setHidden(false);
      lastY = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lets pinned elements lower down the page sit just under the bar
  // while it is showing, and move up when it slides away.
  useEffect(() => {
    document.documentElement.dataset["nav"] = hidden ? "hidden" : "shown";
  }, [hidden]);

  // The bar must be visible whenever the mobile menu is open.
  useEffect(() => {
    if (mobileOpen) setHidden(false);
  }, [mobileOpen]);

  // Dropdowns open on CLICK (hover-opened panels collapsed when the
  // cursor crossed the gap between the nav item and the panel). Close on
  // outside pointerdown and Escape.
  const navRef = React.useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!openSub) return;
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenSub(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenSub(null);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openSub]);

  // "Book a consultation" appears once — as the CTA pill, not a nav row.
  const navItems = siteConfig.navTree.filter((item) => !item.href.startsWith("/contact-us"));

  const isActive = (item: (typeof navItems)[number]) => {
    const selfActive =
      item.href !== "#" &&
      (pathname === item.href ||
        (item.href !== "/" && pathname.startsWith(item.href)));
    const subActive = item.subItems?.some((s) => pathname.startsWith(s.href));
    return selfActive || subActive;
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50">
        <div
          className={
            "relative transition-transform duration-300 ease-out motion-reduce:transition-none " +
            (hidden ? "-translate-y-[130%] pointer-events-none " : "")
          }
        >
          {/* Utility strip — ink-navy, collapses after 40px scroll */}
          <div
            className={
              "hidden lg:block bg-ink-navy overflow-hidden transition-[height,opacity] duration-300 motion-reduce:transition-none " +
              (stripGone ? "h-0 opacity-0 invisible" : "h-9 opacity-100")
            }
          >
            <div className="max-w-site mx-auto px-12 h-9 flex items-center justify-between text-[12.5px]">
              <div className="flex items-center gap-5 text-white/75">
                <p className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  Appointments:{" "}
                  <a href={telHref(siteConfig.phone)} className="hover:text-white transition-colors duration-200">
                    {siteConfig.phone}
                  </a>
                  <span aria-hidden="true">/</span>
                  <a href={telHref(siteConfig.phone2)} className="hover:text-white transition-colors duration-200">
                    {siteConfig.phone2}
                  </a>
                </p>
                <a
                  href={"mailto:" + siteConfig.email}
                  className="hidden xl:flex items-center gap-1.5 hover:text-white transition-colors duration-200"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </div>
              <div className="flex items-center gap-5 text-white/60">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {siteConfig.hours.weekdays} · {siteConfig.hours.time}
                </span>
                <a
                  href={telHref(siteConfig.emergencyPhone)}
                  className="flex items-center gap-1.5 font-semibold text-[#ff8f8f] hover:text-white transition-colors duration-200"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  Emergency contact: {siteConfig.emergencyPhone}
                </a>
                <button
                  type="button"
                  onClick={toggle}
                  aria-pressed={large}
                  aria-label="Toggle larger text"
                  title="Text size"
                  className="ml-1 flex items-baseline gap-0.5 px-1.5 py-0.5 rounded text-white/60 hover:text-white transition-colors duration-200"
                >
                  <span className="text-[11px] leading-none">A</span>
                  <span className={"text-[14px] font-bold leading-none " + (large ? "text-[#ff8f8f]" : "")}>
                    A+
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Floating pill — solid porcelain-white (96%) so it reads crisp
              over both dark and light sections; subtle shadow past 24px;
              auto-hides on scroll-down, returns on scroll-up. */}
          <div className="relative mx-auto mt-3 lg:mt-4 w-[calc(100%-1.5rem)] lg:w-[calc(100%-3rem)] max-w-7xl">
            <div
              className={
                "relative flex items-center justify-between rounded-full bg-white/95 backdrop-blur-[12px] border border-line transition-[height,box-shadow] duration-300 motion-reduce:transition-none " +
                (scrolled
                  ? "h-[62px] shadow-[0_1px_3px_rgba(14,17,22,0.08)]"
                  : "h-[72px] shadow-none")
              }
            >
              {/* Logo — official SVG asset, rendered at 44px so the
                  wordmark stays readable (vector, never upscaled). */}
              <Link
                href="/"
                className="flex items-center shrink-0 pl-6 lg:pl-6 xl:pl-8"
                aria-label={siteConfig.name + " — home"}
              >
                <img
                  src="/images/hero/httpsmungaleeyehospital-logo.svg"
                  alt={siteConfig.name + " logo"}
                  className={"w-auto object-contain transition-[height] duration-300 " + (scrolled ? "h-[38px]" : "h-[44px]")}
                  width={196}
                  height={82}
                  fetchPriority="low"
                />
              </Link>

              {/* Desktop nav — absolutely centered, flat editorial links */}
              <nav
                ref={navRef}
                className="hidden lg:flex flex-1 min-w-0 items-center justify-center gap-0 xl:gap-0.5 px-2"
                aria-label="Main navigation"
              >
                {navItems.map((item) => {
                  const mega = item.label === "Treatments";
                  const hasSub = item.subItems?.length > 0;
                  const open = openSub === item.label;
                  const itemCls =
                    "nav-item font-label-md text-[14px] xl:text-[15px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap transition-colors duration-200 " +
                    (isActive(item) ? "text-ink" : "text-ink/85 hover:text-ink");
                  return (
                    <div
                      key={item.label}
                      className={mega ? "static" : "relative"}
                      onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget)) setOpenSub(null);
                      }}
                    >
                      {hasSub ? (
                        /* Real link + separate chevron toggle (Treatments) */
                        <span className="inline-flex items-center">
                          <Link
                            href={item.href}
                            data-active={isActive(item) || undefined}
                            aria-current={isActive(item) ? "page" : undefined}
                            className={itemCls + " pl-2 xl:pl-2.5 py-2 pr-0.5"}
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setOpenSub(open ? null : item.label)}
                            aria-expanded={open}
                            aria-haspopup="true"
                            aria-label={"Toggle " + item.label + " menu"}
                            className="text-ink/45 hover:text-ink p-1.5 transition-colors duration-200"
                          >
                            <MicroChevron open={open} />
                          </button>
                        </span>
                      ) : (
                        <Link
                          href={item.href}
                          data-active={isActive(item) || undefined}
                          aria-current={isActive(item) ? "page" : undefined}
                          className={itemCls + " px-2 xl:px-2.5 py-2"}
                        >
                          {item.label}
                        </Link>
                      )}
                      {/* Dropdown — always mounted; CSS fade/slide 150ms.
                          `invisible` keeps closed panels unfocusable. */}
                      {item.subItems?.length > 0 && (
                        <div
                          aria-hidden={openSub !== item.label}
                          className={
                            "absolute top-full left-1/2 mt-3 -translate-x-1/2 transition-[opacity,transform] duration-150 motion-reduce:transition-none " +
                            (openSub === item.label
                              ? "visible opacity-100 translate-y-0"
                              : "invisible -translate-y-1 opacity-0 pointer-events-none")
                          }
                        >
                            {mega ? (
                              <TreatmentsMegaMenu onNavigate={() => setOpenSub(null)} />
                            ) : (
                              <div className="w-64 bg-paper rounded-2xl border border-line shadow-brand-md overflow-hidden">
                                <div className="py-2">
                                  {item.subItems.map((sub) => (
                                    <Link
                                      key={sub.href}
                                      href={sub.href}
                                      onClick={() => setOpenSub(null)}
                                      className="block px-4 py-2.5 text-[14px] text-ink/80 hover:text-brand-red-strong transition-colors duration-200"
                                    >
                                      {sub.label}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              {/* Right cluster — Call icon + magnetic primary CTA */}
              <div className="flex shrink-0 items-center gap-2 pr-3">
                <a
                  href={telHref(siteConfig.phone)}
                  aria-label={"Call " + siteConfig.name + " on " + siteConfig.phone}
                  className="hidden xl:flex w-10 h-10 rounded-full ring-1 ring-ink/15 text-ink items-center justify-center hover:ring-brand-red-strong/50 hover:text-brand-red-strong transition-colors duration-200"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <Link
                  href={bookingHref()} data-ga="appointment"
                  className="hidden lg:inline-flex h-11 pl-5 pr-1.5 items-center gap-2.5 bg-primary text-white text-[14px] font-semibold rounded-full shadow-[0_1px_2px_rgba(14,17,22,0.15)] hover:bg-primary-fixed transition-colors duration-200"
                >
                  <span className="xl:hidden">Book</span>
                  <span className="hidden xl:inline">Book a Consultation</span>
                  <span className="w-7 h-7 rounded-full bg-white text-primary flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>

                {/* Mobile: booking icon + menu */}
                <Link
                  href={bookingHref()} data-ga="appointment"
                  aria-label="Book an Appointment"
                  className="lg:hidden w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center shadow-[0_1px_3px_rgba(14,17,22,0.18)]"
                >
                  <CalendarDays className="w-5 h-5" />
                </Link>
                <button
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center text-ink hover:text-brand-red-strong transition-colors"
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileOpen}
                >
                  {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>
        </div>
        <MobileNavDrawer
          isOpen={mobileOpen}
          onClose={() => setMobileOpen(false)}
          textSizeLarge={large}
          onToggleTextSize={toggle}
        />
      </header>
      {/* Flow spacer — fixed strip (36px desktop) + pill preserve page
          layout (hero and everything below shift nothing). */}
      <div className="h-[100px] lg:h-[136px]" aria-hidden="true" />
    </>
  );
}
