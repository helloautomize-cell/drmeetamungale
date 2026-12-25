import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 17.0 - Types of Glaucoma cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "17.0",
  slug: "types-of-glaucoma-explained",
  role: "pillar",
  title: "Types of Glaucoma: Open-Angle, Angle-Closure, Normal-Tension and Secondary",
  seoTitle: "Types of Glaucoma and Their Treatment | Mungale Eye Hospital",
  metaDescription: "Learn the main types of glaucoma, including open-angle, angle-closure, normal-tension, secondary and childhood glaucoma, and how each is diagnosed and treated.",
  topics: ["eye-health"],
  cluster: "glaucoma-types",
  pillarSlug: "types-of-glaucoma-explained",
  order: 0,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-14",
  cover: {
    src: "/images/blog/types-of-glaucoma-explained-cover.svg",
    width: 1280,
    height: 720,
    alt: "Layers icon",
  },
  readMinutes: 14,
  keepReading: [
    { label: "Glaucoma: Symptoms, Causes, Eye Pressure Tests & Treatment", target: "/blog/glaucoma-symptoms-causes-treatment/" },
    { label: "What Is an Acute Glaucoma Attack? Emergency Symptoms", target: "/blog/acute-glaucoma-attack-symptoms-emergency-care/" },
  ],
};
