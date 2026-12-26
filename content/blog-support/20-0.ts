import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 20.0 - Fuchs' Dystrophy cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "20.0",
  slug: "fuchs-dystrophy-symptoms-treatment",
  role: "pillar",
  title: "Fuchs' Dystrophy and Corneal Endothelial Disease: Symptoms, Tests and Treatment",
  seoTitle: "Fuchs' Dystrophy: Symptoms and Care | Mungale Eye Hospital",
  metaDescription: "Fuchs' dystrophy affects the inner layer of the cornea, causing morning blur and glare. Learn the symptoms, tests, stages and treatment options.",
  topics: ["eye-health"],
  cluster: "fuchs-dystrophy",
  pillarSlug: "fuchs-dystrophy-symptoms-treatment",
  order: 0,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-21",
  cover: {
    src: "/images/blog/fuchs-dystrophy-symptoms-treatment-cover.svg",
    width: 1280,
    height: 720,
    alt: "Eye scan icon",
  },
  readMinutes: 14,
  keepReading: [
    { label: "DMEK vs DSEK vs DALK vs PK: What Is the Difference?", target: "/blog/dmek-vs-dsek-vs-dalk-vs-pk/" },
    { label: "After Cataract Surgery: Long-Term Vision, Complications and Follow-Up Care", target: "link:19.0" },
  ],
};
