import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 16.3 - Eye Injuries and Eye Emergencies cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "16.3",
  slug: "corneal-abrasion-scratched-eye-healing",
  title: "Corneal Abrasion (Scratched Eye): Symptoms, Healing Time and Treatment",
  seoTitle: "Scratched Eye: Corneal Abrasion Care | Mungale Eye Hospital",
  metaDescription: "A corneal abrasion is a scratch on the eye's surface. Learn the symptoms, how long a scratched eye takes to heal, treatment and signs of infection.",
  topics: ["eye-health"],
  cluster: "eye-injuries",
  pillarSlug: "eye-injury-first-aid-eye-emergencies",
  order: 3,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-19",
  cover: {
    src: "/images/blog/corneal-abrasion-scratched-eye-healing-cover.svg",
    width: 1280,
    height: 720,
    alt: "Eye scan icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Eye Injuries and Eye Emergencies: First Aid and When to Rush to a Doctor", target: "link:16.0" },
    { label: "Something in My Eye: Safe Ways to Remove Dust and Foreign Bodies", target: "link:16.2" },
    { label: "Corneal Ulcer & Keratitis: Symptoms & Treatment", target: "/blog/corneal-ulcer-keratitis-symptoms-treatment/" },
  ],
};
