import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 17.4 - Types of Glaucoma cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "17.4",
  slug: "pseudoexfoliation-glaucoma",
  title: "Pseudoexfoliation Glaucoma: Causes, Risks and Cataract Surgery Concerns",
  seoTitle: "Pseudoexfoliation Glaucoma Explained | Mungale Eye Hospital",
  metaDescription: "Pseudoexfoliation glaucoma is caused by flaky deposits that block eye drainage. Learn the risks, symptoms, treatment and what it means for cataract surgery.",
  topics: ["eye-health"],
  cluster: "glaucoma-types",
  pillarSlug: "types-of-glaucoma-explained",
  order: 4,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-18",
  cover: {
    src: "/images/blog/pseudoexfoliation-glaucoma-cover.svg",
    width: 1280,
    height: 720,
    alt: "Snowflake icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Types of Glaucoma: Open-Angle, Angle-Closure, Normal-Tension and Secondary", target: "link:17.0" },
    { label: "SLT Laser vs Lifelong Eye Drops: Can Laser Reduce Your Drop Burden?", target: "link:18.4" },
    { label: "Cataract Surgery: Symptoms, When Surgery Is Needed, Lens Options, Procedure & Recovery", target: "/blog/cataract-surgery-guide/" },
  ],
};
