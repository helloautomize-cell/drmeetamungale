import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 11.0 - Contact Lenses cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "11.0",
  slug: "contact-lenses-types-fitting-care-safety",
  role: "pillar",
  title: "Contact Lenses: Types, Fitting, Care and Safety",
  seoTitle: "Contact Lenses: Types, Fitting, Care | Mungale Eye Hospital",
  metaDescription: "A complete contact lenses guide covering lens types, how fitting works, daily care, common problems and when to see an eye doctor in Vadodara.",
  topics: ["eye-health"],
  cluster: "contact-lenses",
  pillarSlug: "contact-lenses-types-fitting-care-safety",
  order: 0,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-01",
  cover: {
    src: "/images/blog/contact-lenses-types-fitting-care-safety-cover.svg",
    width: 1280,
    height: 720,
    alt: "Eye icon",
  },
  readMinutes: 14,
  keepReading: [
    { label: "Spectacle Lenses Explained: Choosing the Right Glasses for Your Eyes", target: "link:12.0" },
  ],
};
