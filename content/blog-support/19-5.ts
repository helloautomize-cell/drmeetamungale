import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 19.5 - After Cataract Surgery cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "19.5",
  slug: "cataract-surgery-diabetes-precautions",
  title: "Cataract Surgery for Diabetics: Precautions Before and After",
  seoTitle: "Cataract Surgery and Diabetes Care | Mungale Eye Hospital",
  metaDescription: "Cataract surgery for diabetics needs extra care. Learn how diabetes affects surgery, blood sugar targets, retinal checks and recovery precautions.",
  topics: ["eye-health"],
  cluster: "after-cataract-surgery",
  pillarSlug: "after-cataract-surgery-long-term-care",
  order: 5,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-20",
  cover: {
    src: "/images/blog/cataract-surgery-diabetes-precautions-cover.svg",
    width: 1280,
    height: 720,
    alt: "Blood drop icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "After Cataract Surgery: Long-Term Vision, Complications and Follow-Up Care", target: "link:19.0" },
    { label: "Blurry Vision Months After Cataract Surgery: Common Causes", target: "link:19.2" },
    { label: "Diabetic Retinopathy: Symptoms, Screening, Stages & Treatment", target: "/blog/diabetic-retinopathy-symptoms-screening-stages-treatment/" },
  ],
};
