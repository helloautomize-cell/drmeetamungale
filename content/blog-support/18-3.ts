import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 18.3 - Glaucoma Eye Drops cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "18.3",
  slug: "missed-glaucoma-eye-drop-dose",
  title: "Missed a Glaucoma Eye Drop Dose? What Happens and What to Do",
  seoTitle: "Missed a Glaucoma Eye Drop Dose? | Mungale Eye Hospital",
  metaDescription: "Missed a glaucoma eye drop dose? Learn what happens to eye pressure, what to do right away and practical tips to stop forgetting your drops.",
  topics: ["eye-health"],
  cluster: "glaucoma-drops",
  pillarSlug: "glaucoma-eye-drops-guide",
  order: 3,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-23",
  cover: {
    src: "/images/blog/missed-glaucoma-eye-drop-dose-cover.svg",
    width: 1280,
    height: 720,
    alt: "Alarm clock icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Life With Glaucoma Eye Drops: Using, Managing and Sticking to Treatment", target: "link:18.0" },
    { label: "How to Put Eye Drops Correctly: Technique, Timing and Gaps Between Drops", target: "link:18.1" },
    { label: "SLT Laser vs Lifelong Eye Drops: Can Laser Reduce Your Drop Burden?", target: "link:18.4" },
  ],
};
