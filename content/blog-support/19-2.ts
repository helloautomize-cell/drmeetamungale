import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 19.2 - After Cataract Surgery cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "19.2",
  slug: "blurry-vision-months-after-cataract-surgery",
  title: "Blurry Vision Months After Cataract Surgery: Common Causes",
  seoTitle: "Blurry Vision After Cataract Surgery | Mungale Eye Hospital",
  metaDescription: "Blurry vision months after cataract surgery is often due to PCO, dry eye or a prescription change. Learn the common causes and when to see your eye doctor.",
  topics: ["eye-health"],
  cluster: "after-cataract-surgery",
  pillarSlug: "after-cataract-surgery-long-term-care",
  order: 2,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-17",
  cover: {
    src: "/images/blog/blurry-vision-months-after-cataract-surgery-cover.svg",
    width: 1280,
    height: 720,
    alt: "Blurred vision icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "After Cataract Surgery: Long-Term Vision, Complications and Follow-Up Care", target: "link:19.0" },
    { label: "Posterior Capsule Opacification (After-Cataract) and YAG Laser Capsulotomy", target: "link:19.1" },
    { label: "Can Dry Eyes Cause Blurry Vision? When to Worry", target: "/blog/can-dry-eyes-cause-blurry-vision/" },
  ],
};
