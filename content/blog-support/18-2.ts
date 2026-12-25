import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 18.2 - Glaucoma Eye Drops cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "18.2",
  slug: "glaucoma-eye-drops-side-effects",
  title: "Side Effects of Glaucoma Eye Drops and What to Do About Them",
  seoTitle: "Glaucoma Eye Drop Side Effects | Mungale Eye Hospital",
  metaDescription: "Glaucoma eye drops can cause redness, stinging, lash growth and other side effects. Learn what is common, what is not and what to do about it.",
  topics: ["eye-health"],
  cluster: "glaucoma-drops",
  pillarSlug: "glaucoma-eye-drops-guide",
  order: 2,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-22",
  cover: {
    src: "/images/blog/glaucoma-eye-drops-side-effects-cover.svg",
    width: 1280,
    height: 720,
    alt: "Warning triangle icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Life With Glaucoma Eye Drops: Using, Managing and Sticking to Treatment", target: "link:18.0" },
    { label: "How to Put Eye Drops Correctly: Technique, Timing and Gaps Between Drops", target: "link:18.1" },
    { label: "SLT Laser vs Lifelong Eye Drops: Can Laser Reduce Your Drop Burden?", target: "link:18.4" },
    { label: "Dry Eye Disease: Causes, Symptoms, Diagnosis & Treatment", target: "/blog/dry-eye-disease-causes-symptoms-treatment/" },
  ],
};
