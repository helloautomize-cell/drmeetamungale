import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 16.5 - Eye Injuries and Eye Emergencies cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "16.5",
  slug: "black-eye-vs-serious-eye-trauma",
  title: "Black Eye vs Serious Eye Trauma: Signs You Should Not Ignore",
  seoTitle: "Black Eye vs Serious Eye Trauma | Mungale Eye Hospital",
  metaDescription: "A black eye is often just bruising, but a blow to the eye can cause hidden damage. Learn the warning signs of serious eye trauma and when to get checked.",
  topics: ["eye-health"],
  cluster: "eye-injuries",
  pillarSlug: "eye-injury-first-aid-eye-emergencies",
  order: 5,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-21",
  cover: {
    src: "/images/blog/black-eye-vs-serious-eye-trauma-cover.svg",
    width: 1280,
    height: 720,
    alt: "Bandage icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Eye Injuries and Eye Emergencies: First Aid and When to Rush to a Doctor", target: "link:16.0" },
    { label: "Something in My Eye: Safe Ways to Remove Dust and Foreign Bodies", target: "link:16.2" },
    { label: "Corneal Abrasion (Scratched Eye): Symptoms, Healing Time and Treatment", target: "link:16.3" },
  ],
};
