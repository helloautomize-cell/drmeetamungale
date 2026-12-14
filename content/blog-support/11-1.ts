import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 11.1 - Contact Lenses cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "11.1",
  slug: "daily-vs-monthly-contact-lenses",
  title: "Daily vs Monthly Contact Lenses: Which Is Right for You?",
  seoTitle: "Daily vs Monthly Contact Lenses | Mungale Eye Hospital",
  metaDescription: "Daily vs monthly contact lenses compared on hygiene, comfort, cost and convenience, so you can choose the right replacement schedule with your eye doctor.",
  topics: ["eye-health"],
  cluster: "contact-lenses",
  pillarSlug: "contact-lenses-types-fitting-care-safety",
  order: 1,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-02",
  cover: {
    src: "/images/blog/daily-vs-monthly-contact-lenses-cover.svg",
    width: 1280,
    height: 720,
    alt: "Calendar icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Contact Lenses: Types, Fitting, Care and Safety", target: "link:11.0" },
    { label: "Contact Lens Care Mistakes: Tap Water, Sleeping in Lenses and Old Cases", target: "link:11.3" },
    { label: "Contact Lens Intolerance: Why Your Lenses Feel Uncomfortable or Dry", target: "link:11.4" },
  ],
};
