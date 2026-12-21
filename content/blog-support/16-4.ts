import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 16.4 - Eye Injuries and Eye Emergencies cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "16.4",
  slug: "firecracker-eye-injury-diwali",
  title: "Firecracker Eye Injuries During Diwali: Prevention and Emergency Care",
  seoTitle: "Firecracker Eye Injury: Diwali Safety | Mungale Eye Hospital",
  metaDescription: "Firecracker eye injuries rise every Diwali. Learn how to prevent them, what first aid to give and which symptoms mean you need emergency eye care.",
  topics: ["eye-health"],
  cluster: "eye-injuries",
  pillarSlug: "eye-injury-first-aid-eye-emergencies",
  order: 4,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-20",
  cover: {
    src: "/images/blog/firecracker-eye-injury-diwali-cover.svg",
    width: 1280,
    height: 720,
    alt: "Flame icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Eye Injuries and Eye Emergencies: First Aid and When to Rush to a Doctor", target: "link:16.0" },
    { label: "Chemical Splash in the Eye: What to Do in the First 10 Minutes", target: "link:16.1" },
    { label: "Seasonal Eye Allergies: Pollen, Dust and Holi Colours", target: "link:15.5" },
  ],
};
