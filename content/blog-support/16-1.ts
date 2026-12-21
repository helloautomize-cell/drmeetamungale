import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 16.1 - Eye Injuries and Eye Emergencies cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "16.1",
  slug: "chemical-splash-eye-first-aid",
  title: "Chemical Splash in the Eye: What to Do in the First 10 Minutes",
  seoTitle: "Chemical Splash in the Eye: First Aid | Mungale Eye Hospital",
  metaDescription: "A chemical splash in the eye needs immediate rinsing. Learn exactly what to do in the first minutes, what to avoid and why alkali burns are so serious.",
  topics: ["eye-health"],
  cluster: "eye-injuries",
  pillarSlug: "eye-injury-first-aid-eye-emergencies",
  order: 1,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-17",
  cover: {
    src: "/images/blog/chemical-splash-eye-first-aid-cover.svg",
    width: 1280,
    height: 720,
    alt: "Water droplets icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Eye Injuries and Eye Emergencies: First Aid and When to Rush to a Doctor", target: "link:16.0" },
    { label: "Something in My Eye: Safe Ways to Remove Dust and Foreign Bodies", target: "link:16.2" },
    { label: "Firecracker Eye Injuries During Diwali: Prevention and Emergency Care", target: "link:16.4" },
  ],
};
