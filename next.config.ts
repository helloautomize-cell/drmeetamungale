import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old WordPress URLs end with "/" — preserve them as canonical.
  trailingSlash: true,
  async rewrites() {
    // Old WordPress leftovers -> 410 Gone (app/api/gone/route.ts) so Google drops them fast.
    const gone = [
      "/wp-content/:path*",
      "/wp-includes/:path*",
      "/wp-admin/:path*",
      "/wp-json",
      "/wp-json/:path*",
      "/xmlrpc.php",
      "/wp-login.php",
      "/feed",
      "/:path*/feed",
      // Old site's slideshow and /new/ test pages, gone for good.
      "/slideshow/:path*",
      "/new/:path*",
    ];
    return { beforeFiles: gone.map((source) => ({ source, destination: "/api/gone" })) };
  },
  async headers() {
    return [
      {
        // Security headers on every route. CSP covers only what the site
        // actually loads: self-hosted assets and fonts, the Google tag
        // (gtag.js + GA4 collection endpoints), and the Google Maps iframe
        // (click-to-load facade).
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            // Verified report-only first: zero real violations across all
            // page types incl. the click-loaded Google Maps iframe.
            // (upgrade-insecure-requests intentionally omitted — it would
            // upgrade http://localhost subresource requests and break local
            // verification; all our resources are same-origin anyway.)
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https://www.googletagmanager.com https://www.google-analytics.com",
              "font-src 'self'",
              "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://stats.g.doubleclick.net https://www.googletagmanager.com",
              "frame-src https://maps.google.com https://www.google.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'self'",
            ].join("; "),
          },
        ],
      },
      {
        // Static media isn't fingerprinted, so cache for 7 days with a
        // week of SWR — photos can be swapped without stale assets living
        // forever, but repeat visits stop re-downloading them.
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // Instagram covers + reel videos are versioned by filename
        // (reel-NN.*) — new posts ship new files, so these cache
        // immutably. Listed after /images/:path* so this Cache-Control
        // wins for the instagram subtree.
        source: "/images/instagram/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/videos/instagram/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // Preview/staging deployments (Vercel previews, dev servers) must
      // never be indexed — production stays fully indexable.
      ...(process.env["VERCEL_ENV"] && process.env["VERCEL_ENV"] !== "production"
        ? [
            {
              source: "/:path*",
              headers: [
                { key: "X-Robots-Tag", value: "noindex, nofollow" },
              ],
            },
          ]
        : []),
    ];
  },
  async redirects() {
    return [
      // WordPress archive artifacts → closest real routes.
      { source: "/photo-gallery", destination: "/gallery/", permanent: true },
      { source: "/photo-gallery/:path*", destination: "/gallery/", permanent: true },
      { source: "/category/:path*", destination: "/blog/", permanent: true },
      { source: "/tag/:path*", destination: "/blog/", permanent: true },
      { source: "/author/:path*", destination: "/blog/", permanent: true },
      { source: "/page/:path*", destination: "/blog/", permanent: true },
      // WordPress leftovers under /blog/ still seen by Google.
      { source: "/blog/category/:path*", destination: "/blog/", permanent: true },
      { source: "/blog/best-foods-for-eye-health/54-5/", destination: "/blog/best-foods-for-eye-health/", permanent: true },
      { source: "/blog/best-eyesight-foods/", destination: "/blog/best-foods-for-eye-health/", permanent: true },
      { source: "/blog/best-foods-for-eye-health-15-superfoods-for-better-vision/", destination: "/blog/best-foods-for-eye-health/", permanent: true },
      // Retired duplicate posts (doctor-approved 17 Nov 2026; see
      // RETIRED_POST_SLUGS in content/blog/index.ts).
      ...([
        ["glaucoma-treatment-options", "/treatments/glaucoma-treatments/"],
        ["how-is-glaucoma-diagnosed-evaluated", "/treatments/glaucoma-evaluation/"],
        ["risks-benefits-of-cataract-surgery", "/treatments/cataract-surgery/"],
        ["benefits-of-cataract-surgery", "/treatments/cataract-surgery/"],
        ["cataract-surgery-vadodara-gujarat", "/treatments/cataract-surgery/"],
        ["the-benefits-of-regular-eye-check-ups", "/answers/complete-eye-examination-what-is-checked/"],
        ["routine-eye-examination", "/answers/complete-eye-examination-what-is-checked/"],
        ["best-eye-hospital-near-me", "/answers/which-eye-specialist-to-see-vadodara/"],
        ["advanced-eye-care-treatment", "/answers/which-eye-specialist-to-see-vadodara/"],
        ["advanced-eye-care-in-vadodara", "/answers/which-eye-specialist-to-see-vadodara/"],
        ["tips-for-choosing-an-eye-care-doctor", "/answers/which-eye-specialist-to-see-vadodara/"],
        ["corneal-ulcer-treatment", "/blog/corneal-ulcer-keratitis-symptoms-treatment/"],
        ["best-eye-hospital-for-corneal-transplant", "/blog/corneal-transplant-surgery/"],
        ["5-easy-eye-care-tips-for-computer-geeks", "/blog/screen-time-dry-eyes-20-20-20-rule/"],
        ["best-eye-hospital-in-vadodara", "/answers/how-to-choose-eye-hospital-vadodara/"],
      ] as const).map(([slug, destination]) => ({
        source: `/blog/${slug}/`,
        destination,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
