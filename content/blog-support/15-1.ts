import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 15.1 - Eye Allergies cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "15.1",
  slug: "itchy-eyes-causes-allergy-triggers",
  title: "Why Do My Eyes Itch So Much? Common Allergy Triggers in Indian Homes",
  seoTitle: "Itchy Eyes: Common Allergy Triggers | Mungale Eye Hospital",
  metaDescription: "Wondering why your eyes itch so much? Learn the common allergy triggers in Indian homes, other causes of itchy eyes and simple ways to get relief.",
  topics: ["eye-health"],
  cluster: "eye-allergies",
  pillarSlug: "eye-allergies-causes-symptoms-treatment",
  order: 1,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-11",
  cover: {
    src: "/images/blog/itchy-eyes-causes-allergy-triggers-cover.svg",
    width: 1280,
    height: 720,
    alt: "Wind icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Eye Allergies: Itchy Eyes, Allergic Conjunctivitis and Long-Term Care", target: "link:15.0" },
    { label: "Anti-Allergy Eye Drops: Antihistamines, Mast Cell Stabilisers and Steroids", target: "link:15.4" },
    { label: "Seasonal Eye Allergies: Pollen, Dust and Holi Colours", target: "link:15.5" },
  ],
};
