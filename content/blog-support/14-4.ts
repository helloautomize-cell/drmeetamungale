import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 14.4 - Conjunctivitis cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "14.4",
  slug: "monsoon-eye-flu-vadodara",
  title: "Eye Flu in the Monsoon: Why Cases Rise in Vadodara Every Year",
  seoTitle: "Eye Flu in the Monsoon: Vadodara | Mungale Eye Hospital",
  metaDescription: "Eye flu cases rise every monsoon in Vadodara. Learn why conjunctivitis spreads in rainy season, how to protect your family and when to see an eye doctor.",
  topics: ["eye-health"],
  cluster: "conjunctivitis",
  pillarSlug: "conjunctivitis-eye-flu-symptoms-treatment",
  order: 4,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-16",
  cover: {
    src: "/images/blog/monsoon-eye-flu-vadodara-cover.svg",
    width: 1280,
    height: 720,
    alt: "Rain cloud icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Conjunctivitis (Eye Flu): Types, Symptoms, Spread and Treatment", target: "link:14.0" },
    { label: "How Long Is Eye Flu Contagious? School, Office and Home Precautions", target: "link:14.2" },
    { label: "Signs Your Child Needs an Eye Test (and the Right Age for the First One)", target: "link:13.5" },
  ],
};
