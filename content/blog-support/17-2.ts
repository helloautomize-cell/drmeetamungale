import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 17.2 - Types of Glaucoma cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "17.2",
  slug: "narrow-angles-laser-peripheral-iridotomy",
  title: "Narrow Angles and Laser Peripheral Iridotomy: Preventing Angle-Closure",
  seoTitle: "Narrow Angles and Laser Iridotomy | Mungale Eye Hospital",
  metaDescription: "Narrow angles can lead to angle-closure glaucoma. Learn what laser peripheral iridotomy is, who needs it, what to expect and how it helps prevent attacks.",
  topics: ["eye-health"],
  cluster: "glaucoma-types",
  pillarSlug: "types-of-glaucoma-explained",
  order: 2,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-16",
  cover: {
    src: "/images/blog/narrow-angles-laser-peripheral-iridotomy-cover.svg",
    width: 1280,
    height: 720,
    alt: "Target icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Types of Glaucoma: Open-Angle, Angle-Closure, Normal-Tension and Secondary", target: "link:17.0" },
    { label: "Steroid-Induced Glaucoma: The Hidden Risk of Long-Term Steroid Drops", target: "link:17.3" },
    { label: "What Is an Acute Glaucoma Attack? Emergency Symptoms", target: "/blog/acute-glaucoma-attack-symptoms-emergency-care/" },
  ],
};
