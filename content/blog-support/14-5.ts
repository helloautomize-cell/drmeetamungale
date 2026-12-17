import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 14.5 - Conjunctivitis cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "14.5",
  slug: "blurred-vision-after-conjunctivitis",
  title: "When Conjunctivitis Affects the Cornea: Blurred Vision After Eye Flu",
  seoTitle: "Blurred Vision After Eye Flu | Mungale Eye Hospital",
  metaDescription: "Blurred vision after conjunctivitis can mean the cornea is inflamed. Learn why it happens, how long it lasts, how it is treated and when to see a doctor.",
  topics: ["eye-health"],
  cluster: "conjunctivitis",
  pillarSlug: "conjunctivitis-eye-flu-symptoms-treatment",
  order: 5,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-17",
  cover: {
    src: "/images/blog/blurred-vision-after-conjunctivitis-cover.svg",
    width: 1280,
    height: 720,
    alt: "Eye with slash icon",
  },
  readMinutes: 4,
  keepReading: [
    { label: "Conjunctivitis (Eye Flu): Types, Symptoms, Spread and Treatment", target: "link:14.0" },
    { label: "Can You Use Steroid Eye Drops for Eye Flu Without a Doctor?", target: "link:14.3" },
    { label: "Viral vs Bacterial vs Allergic Conjunctivitis: How to Tell the Difference", target: "link:14.1" },
  ],
};
