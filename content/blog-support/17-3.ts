import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 17.3 - Types of Glaucoma cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "17.3",
  slug: "steroid-induced-glaucoma",
  title: "Steroid-Induced Glaucoma: The Hidden Risk of Long-Term Steroid Drops",
  seoTitle: "Steroid-Induced Glaucoma: Key Risks | Mungale Eye Hospital",
  metaDescription: "Steroid-induced glaucoma can develop silently with long-term steroid drops, tablets or inhalers. Learn who is at risk, warning signs and how it is managed.",
  topics: ["eye-health"],
  cluster: "glaucoma-types",
  pillarSlug: "types-of-glaucoma-explained",
  order: 3,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-17",
  cover: {
    src: "/images/blog/steroid-induced-glaucoma-cover.svg",
    width: 1280,
    height: 720,
    alt: "Pill icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Types of Glaucoma: Open-Angle, Angle-Closure, Normal-Tension and Secondary", target: "link:17.0" },
    { label: "Life With Glaucoma Eye Drops: Using, Managing and Sticking to Treatment", target: "link:18.0" },
    { label: "Can You Use Steroid Eye Drops for Eye Flu Without a Doctor?", target: "link:14.3" },
    { label: "Anti-Allergy Eye Drops: Antihistamines, Mast Cell Stabilisers and Steroids", target: "link:15.4" },
  ],
};
