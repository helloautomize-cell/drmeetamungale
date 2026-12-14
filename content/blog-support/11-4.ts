import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 11.4 - Contact Lenses cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "11.4",
  slug: "contact-lens-discomfort-dry-causes",
  title: "Contact Lens Intolerance: Why Your Lenses Feel Uncomfortable or Dry",
  seoTitle: "Contact Lens Discomfort and Dryness | Mungale Eye Hospital",
  metaDescription: "Contact lens discomfort can come from dry eye, poor fit, deposits or allergies. Learn the common causes, simple fixes and when to see an eye doctor.",
  topics: ["eye-health"],
  cluster: "contact-lenses",
  pillarSlug: "contact-lenses-types-fitting-care-safety",
  order: 4,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-05",
  cover: {
    src: "/images/blog/contact-lens-discomfort-dry-causes-cover.svg",
    width: 1280,
    height: 720,
    alt: "Water drop icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Contact Lenses: Types, Fitting, Care and Safety", target: "link:11.0" },
    { label: "Contact Lens Care Mistakes: Tap Water, Sleeping in Lenses and Old Cases", target: "link:11.3" },
    { label: "Blue Cut Lenses: Do They Really Protect Your Eyes From Screens?", target: "link:12.2" },
  ],
};
