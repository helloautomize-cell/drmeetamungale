import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 20.5 - Fuchs' Dystrophy cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "20.5",
  slug: "types-of-corneal-dystrophy",
  title: "Types of Corneal Dystrophy: Inherited Cornea Conditions Explained",
  seoTitle: "Types of Corneal Dystrophy | Mungale Eye Hospital",
  metaDescription: "Corneal dystrophies are inherited conditions affecting corneal clarity. Learn the main types by corneal layer, common symptoms, diagnosis and treatment.",
  topics: ["eye-health"],
  cluster: "fuchs-dystrophy",
  pillarSlug: "fuchs-dystrophy-symptoms-treatment",
  order: 5,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-26",
  cover: {
    src: "/images/blog/types-of-corneal-dystrophy-cover.svg",
    width: 1280,
    height: 720,
    alt: "DNA icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Fuchs' Dystrophy and Corneal Endothelial Disease: Symptoms, Tests and Treatment", target: "link:20.0" },
    { label: "Recurrent Corneal Erosion: Waking Up With Sudden Eye Pain", target: "link:20.4" },
    { label: "Am I a Good Candidate for LASIK?", target: "/blog/lasik-candidate-eligibility-criteria/" },
  ],
};
