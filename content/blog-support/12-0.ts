import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 12.0 - Spectacle Lenses cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "12.0",
  slug: "types-of-spectacle-lenses-guide",
  role: "pillar",
  title: "Spectacle Lenses Explained: Choosing the Right Glasses for Your Eyes",
  seoTitle: "Types of Spectacle Lenses Explained | Mungale Eye Hospital",
  metaDescription: "A clear guide to types of spectacle lenses, from single vision and progressives to coatings and materials, so you can choose glasses that suit your eyes.",
  topics: ["eye-health"],
  cluster: "spectacle-lenses",
  pillarSlug: "types-of-spectacle-lenses-guide",
  order: 0,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-07",
  cover: {
    src: "/images/blog/types-of-spectacle-lenses-guide-cover.svg",
    width: 1280,
    height: 720,
    alt: "Glasses icon",
  },
  readMinutes: 12,
  keepReading: [
    { label: "Contact Lenses: Types, Fitting, Care and Safety", target: "link:11.0" },
  ],
};
