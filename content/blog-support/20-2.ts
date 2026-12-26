import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 20.2 - Fuchs' Dystrophy cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "20.2",
  slug: "specular-microscopy-endothelial-cell-count",
  title: "Specular Microscopy: What Your Endothelial Cell Count Means",
  seoTitle: "Specular Microscopy and Cell Count | Mungale Eye Hospital",
  metaDescription: "Specular microscopy counts the cells that keep your cornea clear. Learn how the test works, what endothelial cell count results mean and who needs it.",
  topics: ["eye-health"],
  cluster: "fuchs-dystrophy",
  pillarSlug: "fuchs-dystrophy-symptoms-treatment",
  order: 2,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-23",
  cover: {
    src: "/images/blog/specular-microscopy-endothelial-cell-count-cover.svg",
    width: 1280,
    height: 720,
    alt: "Microscope icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Fuchs' Dystrophy and Corneal Endothelial Disease: Symptoms, Tests and Treatment", target: "link:20.0" },
    { label: "Blurry Vision in the Morning That Clears by Afternoon: Is It Fuchs' Dystrophy?", target: "link:20.1" },
    { label: "Corneal Swelling (Corneal Edema) After Cataract Surgery: Causes and Treatment", target: "link:20.3" },
  ],
};
