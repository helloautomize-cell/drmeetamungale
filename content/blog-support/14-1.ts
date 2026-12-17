import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 14.1 - Conjunctivitis cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "14.1",
  slug: "viral-bacterial-allergic-conjunctivitis-difference",
  title: "Viral vs Bacterial vs Allergic Conjunctivitis: How to Tell the Difference",
  seoTitle: "Types of Conjunctivitis Explained | Mungale Eye Hospital",
  metaDescription: "Learn the difference between viral, bacterial and allergic conjunctivitis, including symptoms, discharge, contagiousness and how each type is treated.",
  topics: ["eye-health"],
  cluster: "conjunctivitis",
  pillarSlug: "conjunctivitis-eye-flu-symptoms-treatment",
  order: 1,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-13",
  cover: {
    src: "/images/blog/viral-bacterial-allergic-conjunctivitis-difference-cover.svg",
    width: 1280,
    height: 720,
    alt: "Microscope icon",
  },
  readMinutes: 4,
  keepReading: [
    { label: "Conjunctivitis (Eye Flu): Types, Symptoms, Spread and Treatment", target: "link:14.0" },
    { label: "How Long Is Eye Flu Contagious? School, Office and Home Precautions", target: "link:14.2" },
    { label: "Can You Use Steroid Eye Drops for Eye Flu Without a Doctor?", target: "link:14.3" },
  ],
};
