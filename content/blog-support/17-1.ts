import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 17.1 - Types of Glaucoma cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "17.1",
  slug: "normal-tension-glaucoma",
  title: "Normal-Tension Glaucoma: Optic Nerve Damage With Normal Eye Pressure",
  seoTitle: "Normal-Tension Glaucoma Explained | Mungale Eye Hospital",
  metaDescription: "Normal-tension glaucoma damages the optic nerve even when eye pressure is normal. Learn the causes, risk factors, how it is diagnosed and treated.",
  topics: ["eye-health"],
  cluster: "glaucoma-types",
  pillarSlug: "types-of-glaucoma-explained",
  order: 1,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-15",
  cover: {
    src: "/images/blog/normal-tension-glaucoma-cover.svg",
    width: 1280,
    height: 720,
    alt: "Gauge icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Types of Glaucoma: Open-Angle, Angle-Closure, Normal-Tension and Secondary", target: "link:17.0" },
    { label: "Life With Glaucoma Eye Drops: Using, Managing and Sticking to Treatment", target: "link:18.0" },
    { label: "Glaucoma Eye Tests Explained: Tonometry, OCT, Visual Field", target: "/blog/glaucoma-eye-tests-tonometry-oct-visual-field/" },
  ],
};
