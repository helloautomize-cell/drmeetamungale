import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 11.5 - Contact Lenses cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "11.5",
  slug: "coloured-contact-lenses-safety",
  title: "Coloured and Cosmetic Contact Lenses: Are They Safe Without a Prescription?",
  seoTitle: "Are Coloured Contact Lenses Safe? | Mungale Eye Hospital",
  metaDescription: "Coloured contact lenses can be safe when properly fitted and prescribed. Learn the risks of unprescribed cosmetic lenses and how to wear them safely.",
  topics: ["eye-health"],
  cluster: "contact-lenses",
  pillarSlug: "contact-lenses-types-fitting-care-safety",
  order: 5,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-06",
  cover: {
    src: "/images/blog/coloured-contact-lenses-safety-cover.svg",
    width: 1280,
    height: 720,
    alt: "Colour palette icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Contact Lenses: Types, Fitting, Care and Safety", target: "link:11.0" },
    { label: "Contact Lens Care Mistakes: Tap Water, Sleeping in Lenses and Old Cases", target: "link:11.3" },
    { label: "Daily vs Monthly Contact Lenses: Which Is Right for You?", target: "link:11.1" },
  ],
};
