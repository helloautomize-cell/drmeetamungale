import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 15.0 - Eye Allergies cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "15.0",
  slug: "eye-allergies-causes-symptoms-treatment",
  role: "pillar",
  title: "Eye Allergies: Itchy Eyes, Allergic Conjunctivitis and Long-Term Care",
  seoTitle: "Eye Allergies: Causes and Treatment | Mungale Eye Hospital",
  metaDescription: "Eye allergies cause itchy, watery, red eyes. Learn common triggers, types of allergic conjunctivitis, treatment options and how to protect the cornea.",
  topics: ["eye-health"],
  cluster: "eye-allergies",
  pillarSlug: "eye-allergies-causes-symptoms-treatment",
  order: 0,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-10",
  cover: {
    src: "/images/blog/eye-allergies-causes-symptoms-treatment-cover.svg",
    width: 1280,
    height: 720,
    alt: "Flower icon",
  },
  readMinutes: 15,
  keepReading: [
    { label: "Conjunctivitis (Eye Flu): Types, Symptoms and Treatment", target: "link:14.0" },
    { label: "Keratoconus: Symptoms, Causes, Diagnosis and Treatment", target: "/blog/keratoconus-symptoms-causes-diagnosis-treatment/" },
  ],
};
