import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 12.3 - Spectacle Lenses cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "12.3",
  slug: "photochromic-lenses-pros-cons",
  title: "Photochromic Lenses: Pros, Cons and Who Should Choose Them",
  seoTitle: "Photochromic Lenses: Pros and Cons | Mungale Eye Hospital",
  metaDescription: "Photochromic lenses darken in sunlight and clear indoors. Learn how they work, their pros and cons, and whether they suit your lifestyle and driving needs.",
  topics: ["eye-health"],
  cluster: "spectacle-lenses",
  pillarSlug: "types-of-spectacle-lenses-guide",
  order: 3,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-10",
  cover: {
    src: "/images/blog/photochromic-lenses-pros-cons-cover.svg",
    width: 1280,
    height: 720,
    alt: "Sun and moon icon",
  },
  readMinutes: 4,
  keepReading: [
    { label: "Spectacle Lenses Explained: Choosing the Right Glasses for Your Eyes", target: "link:12.0" },
    { label: "Anti-Glare, High-Index and Polycarbonate Lenses: Which Are Worth It?", target: "link:12.4" },
    { label: "Progressive vs Bifocal Lenses: Which Is Better After 40?", target: "link:12.1" },
  ],
};
