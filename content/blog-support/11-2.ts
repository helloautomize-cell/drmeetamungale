import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 11.2 - Contact Lenses cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "11.2",
  slug: "toric-contact-lenses-astigmatism",
  title: "Toric Contact Lenses for Astigmatism: How They Work and Who Needs Them",
  seoTitle: "Toric Contact Lenses for Astigmatism | Mungale Eye Hospital",
  metaDescription: "Toric contact lenses correct astigmatism by staying aligned on the eye. Learn how they work, who needs them and what to expect from a toric lens fitting.",
  topics: ["eye-health"],
  cluster: "contact-lenses",
  pillarSlug: "contact-lenses-types-fitting-care-safety",
  order: 2,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-03",
  cover: {
    src: "/images/blog/toric-contact-lenses-astigmatism-cover.svg",
    width: 1280,
    height: 720,
    alt: "Eye scan icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Contact Lenses: Types, Fitting, Care and Safety", target: "link:11.0" },
    { label: "Daily vs Monthly Contact Lenses: Which Is Right for You?", target: "link:11.1" },
    { label: "Spectacle Lenses Explained: Choosing the Right Glasses for Your Eyes", target: "link:12.0" },
  ],
};
