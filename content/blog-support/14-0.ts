import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 14.0 - Conjunctivitis cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "14.0",
  slug: "conjunctivitis-eye-flu-symptoms-treatment",
  role: "pillar",
  title: "Conjunctivitis (Eye Flu): Types, Symptoms, Spread and Treatment",
  seoTitle: "Conjunctivitis (Eye Flu): Types, Care | Mungale Eye Hospital",
  metaDescription: "Conjunctivitis, or eye flu, causes red, watery, sticky eyes. Learn the types, symptoms, how it spreads, treatment options and when to see an eye doctor.",
  topics: ["eye-health"],
  cluster: "conjunctivitis",
  pillarSlug: "conjunctivitis-eye-flu-symptoms-treatment",
  order: 0,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-12",
  cover: {
    src: "/images/blog/conjunctivitis-eye-flu-symptoms-treatment-cover.svg",
    width: 1280,
    height: 720,
    alt: "Virus icon",
  },
  readMinutes: 14,
  keepReading: [
    { label: "Corneal Ulcer & Keratitis: Symptoms & Treatment", target: "/blog/corneal-ulcer-keratitis-symptoms-treatment/" },
    { label: "Dry Eye Disease: Causes, Symptoms, Diagnosis & Treatment", target: "/blog/dry-eye-disease-causes-symptoms-treatment/" },
  ],
};
