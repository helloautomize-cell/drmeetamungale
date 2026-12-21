import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 15.3 - Eye Allergies cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "15.3",
  slug: "eye-rubbing-keratoconus-risk",
  title: "Eye Rubbing and Keratoconus: Why Allergic Kids Must Stop Rubbing",
  seoTitle: "Eye Rubbing and Keratoconus Risk | Mungale Eye Hospital",
  metaDescription: "Eye rubbing is linked with keratoconus. Learn why rubbing harms the cornea, which children are most at risk and practical ways to break the habit.",
  topics: ["eye-health"],
  cluster: "eye-allergies",
  pillarSlug: "eye-allergies-causes-symptoms-treatment",
  order: 3,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-13",
  cover: {
    src: "/images/blog/eye-rubbing-keratoconus-risk-cover.svg",
    width: 1280,
    height: 720,
    alt: "Hand icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Eye Allergies: Itchy Eyes, Allergic Conjunctivitis and Long-Term Care", target: "link:15.0" },
    { label: "Vernal Keratoconjunctivitis (VKC) in Children: Symptoms and Treatment", target: "link:15.2" },
    { label: "Keratoconus: Symptoms, Causes, Diagnosis and Treatment", target: "/blog/keratoconus-symptoms-causes-diagnosis-treatment/" },
    { label: "Corneal Cross-Linking (C3R) for Keratoconus", target: "/blog/c3r-cxl-keratoconus-corneal-cross-linking/" },
  ],
};
