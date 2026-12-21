import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 15.5 - Eye Allergies cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "15.5",
  slug: "seasonal-eye-allergies-pollen-dust-holi",
  title: "Seasonal Eye Allergies: Pollen, Dust and Holi Colours",
  seoTitle: "Seasonal Eye Allergies and Holi | Mungale Eye Hospital",
  metaDescription: "Seasonal eye allergies flare with pollen, dust and festival colours. Learn the triggers through the year in Gujarat and how to protect your eyes.",
  topics: ["eye-health"],
  cluster: "eye-allergies",
  pillarSlug: "eye-allergies-causes-symptoms-treatment",
  order: 5,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-15",
  cover: {
    src: "/images/blog/seasonal-eye-allergies-pollen-dust-holi-cover.svg",
    width: 1280,
    height: 720,
    alt: "Sun icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Eye Allergies: Itchy Eyes, Allergic Conjunctivitis and Long-Term Care", target: "link:15.0" },
    { label: "Why Do My Eyes Itch So Much? Common Allergy Triggers in Indian Homes", target: "link:15.1" },
    { label: "Firecracker Eye Injuries During Diwali: Prevention and Emergency Care", target: "link:16.4" },
    { label: "Chemical Splash in the Eye: What to Do in the First 10 Minutes", target: "link:16.1" },
  ],
};
