import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 17.5 - Types of Glaucoma cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "17.5",
  slug: "congenital-childhood-glaucoma-signs",
  title: "Childhood and Congenital Glaucoma: Signs Parents Should Watch For",
  seoTitle: "Childhood Glaucoma: Signs for Parents | Mungale Eye Hospital",
  metaDescription: "Congenital and childhood glaucoma can affect babies and children. Learn the early signs parents should watch for, how it is diagnosed and treatment options.",
  topics: ["eye-health"],
  cluster: "glaucoma-types",
  pillarSlug: "types-of-glaucoma-explained",
  order: 5,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-19",
  cover: {
    src: "/images/blog/congenital-childhood-glaucoma-signs-cover.svg",
    width: 1280,
    height: 720,
    alt: "Child icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Types of Glaucoma: Open-Angle, Angle-Closure, Normal-Tension and Secondary", target: "link:17.0" },
    { label: "Narrow Angles and Laser Peripheral Iridotomy: Preventing Angle-Closure", target: "link:17.2" },
    { label: "Glaucoma: Symptoms, Causes, Eye Pressure Tests & Treatment", target: "/blog/glaucoma-symptoms-causes-treatment/" },
  ],
};
