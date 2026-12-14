import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 12.1 - Spectacle Lenses cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "12.1",
  slug: "progressive-vs-bifocal-lenses",
  title: "Progressive vs Bifocal Lenses: Which Is Better After 40?",
  seoTitle: "Progressive vs Bifocal Lenses | Mungale Eye Hospital",
  metaDescription: "Progressive vs bifocal lenses compared for clarity, comfort, adaptation and cost, to help you choose the right glasses for near and far vision after 40.",
  topics: ["eye-health"],
  cluster: "spectacle-lenses",
  pillarSlug: "types-of-spectacle-lenses-guide",
  order: 1,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-08",
  cover: {
    src: "/images/blog/progressive-vs-bifocal-lenses-cover.svg",
    width: 1280,
    height: 720,
    alt: "Layers icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Spectacle Lenses Explained: Choosing the Right Glasses for Your Eyes", target: "link:12.0" },
    { label: "Headache With New Glasses: How Long Is Adjustment Normal?", target: "link:12.5" },
    { label: "Anti-Glare, High-Index and Polycarbonate Lenses: Which Are Worth It?", target: "link:12.4" },
  ],
};
