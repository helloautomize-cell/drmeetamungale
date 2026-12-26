import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 20.3 - Fuchs' Dystrophy cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "20.3",
  slug: "corneal-edema-after-cataract-surgery",
  title: "Corneal Swelling (Corneal Edema) After Cataract Surgery: Causes and Treatment",
  seoTitle: "Corneal Edema After Cataract Surgery | Mungale Eye Hospital",
  metaDescription: "Corneal edema after cataract surgery causes hazy vision. Learn why the cornea swells, how long it lasts, treatment options and when a transplant is needed.",
  topics: ["eye-health"],
  cluster: "fuchs-dystrophy",
  pillarSlug: "fuchs-dystrophy-symptoms-treatment",
  order: 3,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-24",
  cover: {
    src: "/images/blog/corneal-edema-after-cataract-surgery-cover.svg",
    width: 1280,
    height: 720,
    alt: "Waves icon",
  },
  readMinutes: 4,
  keepReading: [
    { label: "Fuchs' Dystrophy and Corneal Endothelial Disease: Symptoms, Tests and Treatment", target: "link:20.0" },
    { label: "Specular Microscopy: What Your Endothelial Cell Count Means", target: "link:20.2" },
    { label: "After Cataract Surgery: Long-Term Vision, Complications and Follow-Up Care", target: "link:19.0" },
  ],
};
