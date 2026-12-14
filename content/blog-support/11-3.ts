import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 11.3 - Contact Lenses cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "11.3",
  slug: "contact-lens-care-mistakes",
  title: "Contact Lens Care Mistakes: Tap Water, Sleeping in Lenses and Old Cases",
  seoTitle: "Contact Lens Care Mistakes to Avoid | Mungale Eye Hospital",
  metaDescription: "Tap water, sleeping in lenses and old cases are common contact lens care mistakes. Learn which habits raise infection risk and how to fix your routine.",
  topics: ["eye-health"],
  cluster: "contact-lenses",
  pillarSlug: "contact-lenses-types-fitting-care-safety",
  order: 3,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-04",
  cover: {
    src: "/images/blog/contact-lens-care-mistakes-cover.svg",
    width: 1280,
    height: 720,
    alt: "Water drops icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Contact Lenses: Types, Fitting, Care and Safety", target: "link:11.0" },
    { label: "Daily vs Monthly Contact Lenses: Which Is Right for You?", target: "link:11.1" },
    { label: "Coloured and Cosmetic Contact Lenses: Are They Safe Without a Prescription?", target: "link:11.5" },
  ],
};
