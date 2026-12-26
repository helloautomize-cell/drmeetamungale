import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 20.4 - Fuchs' Dystrophy cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "20.4",
  slug: "recurrent-corneal-erosion",
  title: "Recurrent Corneal Erosion: Waking Up With Sudden Eye Pain",
  seoTitle: "Recurrent Corneal Erosion Explained | Mungale Eye Hospital",
  metaDescription: "Recurrent corneal erosion causes sudden eye pain on waking, often after a past scratch. Learn the causes, first aid, treatment options and prevention tips.",
  topics: ["eye-health"],
  cluster: "fuchs-dystrophy",
  pillarSlug: "fuchs-dystrophy-symptoms-treatment",
  order: 4,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-25",
  cover: {
    src: "/images/blog/recurrent-corneal-erosion-cover.svg",
    width: 1280,
    height: 720,
    alt: "Bed icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Fuchs' Dystrophy and Corneal Endothelial Disease: Symptoms, Tests and Treatment", target: "link:20.0" },
    { label: "Types of Corneal Dystrophy: Inherited Cornea Conditions Explained", target: "link:20.5" },
    { label: "Corneal Abrasion (Scratched Eye): Symptoms, Healing Time and Treatment", target: "link:16.3" },
  ],
};
