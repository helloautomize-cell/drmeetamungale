import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 16.2 - Eye Injuries and Eye Emergencies cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "16.2",
  slug: "foreign-body-in-eye-removal",
  title: "Something in My Eye: Safe Ways to Remove Dust and Foreign Bodies",
  seoTitle: "Foreign Body in the Eye: Safe Removal | Mungale Eye Hospital",
  metaDescription: "Got something in your eye? Learn safe ways to remove dust and small particles, what not to do, and when a foreign body needs an eye doctor.",
  topics: ["eye-health"],
  cluster: "eye-injuries",
  pillarSlug: "eye-injury-first-aid-eye-emergencies",
  order: 2,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-18",
  cover: {
    src: "/images/blog/foreign-body-in-eye-removal-cover.svg",
    width: 1280,
    height: 720,
    alt: "Magnifying glass icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Eye Injuries and Eye Emergencies: First Aid and When to Rush to a Doctor", target: "link:16.0" },
    { label: "Corneal Abrasion (Scratched Eye): Symptoms, Healing Time and Treatment", target: "link:16.3" },
    { label: "Chemical Splash in the Eye: What to Do in the First 10 Minutes", target: "link:16.1" },
  ],
};
