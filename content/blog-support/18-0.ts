import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 18.0 - Glaucoma Eye Drops cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "18.0",
  slug: "glaucoma-eye-drops-guide",
  role: "pillar",
  title: "Life With Glaucoma Eye Drops: Using, Managing and Sticking to Treatment",
  seoTitle: "Glaucoma Eye Drops: Daily Use Guide | Mungale Eye Hospital",
  metaDescription: "A practical guide to glaucoma eye drops: how they work, how to use them correctly, side effects, missed doses and tips for sticking to treatment long term.",
  topics: ["eye-health"],
  cluster: "glaucoma-drops",
  pillarSlug: "glaucoma-eye-drops-guide",
  order: 0,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-20",
  cover: {
    src: "/images/blog/glaucoma-eye-drops-guide-cover.svg",
    width: 1280,
    height: 720,
    alt: "Eye drop icon",
  },
  readMinutes: 15,
  keepReading: [
    { label: "Glaucoma Treatment Options: Drops, Laser or Surgery?", target: "/blog/glaucoma-treatment-options-drops-laser-surgery/" },
    { label: "Types of Glaucoma: Open-Angle, Angle-Closure, Normal-Tension and Secondary", target: "link:17.0" },
  ],
};
