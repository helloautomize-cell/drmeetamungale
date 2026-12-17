import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 14.3 - Conjunctivitis cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "14.3",
  slug: "steroid-eye-drops-eye-flu-risks",
  title: "Can You Use Steroid Eye Drops for Eye Flu Without a Doctor?",
  seoTitle: "Steroid Eye Drops for Eye Flu: Risks | Mungale Eye Hospital",
  metaDescription: "Steroid eye drops can make eye flu feel better fast, but using them without a doctor can worsen infections and raise eye pressure. Learn the risks.",
  topics: ["eye-health"],
  cluster: "conjunctivitis",
  pillarSlug: "conjunctivitis-eye-flu-symptoms-treatment",
  order: 3,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-15",
  cover: {
    src: "/images/blog/steroid-eye-drops-eye-flu-risks-cover.svg",
    width: 1280,
    height: 720,
    alt: "Pill icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Conjunctivitis (Eye Flu): Types, Symptoms, Spread and Treatment", target: "link:14.0" },
    { label: "When Conjunctivitis Affects the Cornea: Blurred Vision After Eye Flu", target: "link:14.5" },
    { label: "Viral vs Bacterial vs Allergic Conjunctivitis: How to Tell the Difference", target: "link:14.1" },
  ],
};
