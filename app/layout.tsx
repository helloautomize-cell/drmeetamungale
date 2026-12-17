import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/layout/FloatingCTA";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { JsonLd } from "@/components/seo/JsonLd";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { AnalyticsEvents } from "@/components/AnalyticsEvents";
import { hospitalJsonLd } from "@/content/seo";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

// Variable Fraunces — weight range + opsz (optical sizing) only; the
// SOFT/WONK axes were unused and each extra axis inflates the woff2.
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name + " — " + siteConfig.tagline,
    template: "%s | " + siteConfig.name,
  },
  description: siteConfig.tagline,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.tagline,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/mungale/og-default.jpg",
        width: 1200,
        height: 630,
        alt: siteConfig.name + " — eye hospital in Kothi, Vadodara",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/mungale/og-default.jpg"],
  },
  verification: {
    google: "dggu9bruS91K2Oh-LpmWgfU-A1t9aU9RFclEZS9WxjE",
  },
  // Icons come from file conventions: app/icon.png (square 512 eye mark)
  // and app/apple-icon.png (180) — the wide logo SVG was not a suitable
  // favicon, so a square mark generated from it is used instead.
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#111723" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={plusJakarta.variable + " " + fraunces.variable} suppressHydrationWarning>
      <head>
        {/* Adds .js to <html> before first paint — .reveal content is only
            hidden when JS is on, so nothing stays invisible if JS fails. */}
        <script
          dangerouslySetInnerHTML={{
            __html: [
              "document.documentElement.classList.add('js');",
              // Reveal .reveal elements already in the viewport at parse
              // time — before hydration — so they aren't hydration-gated
              // (LCP). Instant, no transition: nothing to reveal "from".
              "if('IntersectionObserver' in window){addEventListener('DOMContentLoaded',function(){",
              "var io=new IntersectionObserver(function(es){es.forEach(function(e){",
              "if(e.isIntersecting){e.target.classList.add('is-visible','reveal-instant');io.unobserve(e.target);}});",
              "},{rootMargin:'0px 0px -5% 0px',threshold:0});",
              "document.querySelectorAll('.reveal').forEach(function(n){io.observe(n);});});}",
              // GA4 stub — ~100 bytes, runs at parse time so every
              // gtag()/sendEvent call queues into dataLayer. gtag.js itself
              // is injected lazily by AnalyticsEvents on first interaction
              // (or a timer fallback) so it never competes with the LCP
              // image or blocks hydration. Queued calls flush on load.
              "window.dataLayer=window.dataLayer||[];",
              "function gtag(){dataLayer.push(arguments)}",
              "gtag('js',new Date());",
              "gtag('config','G-XMGYEFNLY5');",
            ].join(""),
          }}
        />
      </head>
      <body className="font-sans bg-background text-on-surface min-h-screen flex flex-col overflow-x-clip">
        <JsonLd data={hospitalJsonLd()} />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-on-primary font-label-md text-label-md"
        >
          Skip to content
        </a>
        <Header />
        <main className="flex-1" id="content">{children}</main>
        <Footer />
        <FloatingCTA />
        <WhatsAppFloat />
        <RevealObserver />
        <AnalyticsEvents />
        {/* Vercel Web Analytics: cookieless, no personal data, counts every
            visit regardless of the cookie banner. GA4 stays consent-based. */}
        <Script id="vercel-web-analytics" strategy="afterInteractive">
          {`window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};`}
        </Script>
        <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
