import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 14.2 - Conjunctivitis cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "14.2",
  slug: "how-long-is-eye-flu-contagious",
  title: "How Long Is Eye Flu Contagious? School, Office and Home Precautions",
  seoTitle: "How Long Is Eye Flu Contagious? | Mungale Eye Hospital",
  metaDescription: "How long is eye flu contagious, and when can you return to school or work? Learn how conjunctivitis spreads and practical precautions for home and office.",
  topics: ["eye-health"],
  cluster: "conjunctivitis",
  pillarSlug: "conjunctivitis-eye-flu-symptoms-treatment",
  order: 2,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-14",
  cover: {
    src: "/images/blog/how-long-is-eye-flu-contagious-cover.svg",
    width: 1280,
    height: 720,
    alt: "Timer icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Conjunctivitis (Eye Flu): Types, Symptoms, Spread and Treatment", target: "link:14.0" },
    { label: "Eye Flu in the Monsoon: Why Cases Rise in Vadodara Every Year", target: "link:14.4" },
    { label: "Viral vs Bacterial vs Allergic Conjunctivitis: How to Tell the Difference", target: "link:14.1" },
  ],
};
