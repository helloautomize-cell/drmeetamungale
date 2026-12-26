import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 19.1 - After Cataract Surgery cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "19.1",
  slug: "yag-laser-capsulotomy-pco",
  title: "Posterior Capsule Opacification (After-Cataract) and YAG Laser Capsulotomy",
  seoTitle: "YAG Laser After Cataract Surgery | Mungale Eye Hospital",
  metaDescription: "Posterior capsule opacification can blur vision after cataract surgery. Learn how YAG laser capsulotomy works, what to expect and how quickly vision improves.",
  topics: ["eye-health"],
  cluster: "after-cataract-surgery",
  pillarSlug: "after-cataract-surgery-long-term-care",
  order: 1,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-16",
  cover: {
    src: "/images/blog/yag-laser-capsulotomy-pco-cover.svg",
    width: 1280,
    height: 720,
    alt: "Laser bolt icon",
  },
  readMinutes: 4,
  keepReading: [
    { label: "After Cataract Surgery: Long-Term Vision, Complications and Follow-Up Care", target: "link:19.0" },
    { label: "Blurry Vision Months After Cataract Surgery: Common Causes", target: "link:19.2" },
  ],
};
