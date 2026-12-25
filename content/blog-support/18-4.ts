import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 18.4 - Glaucoma Eye Drops cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "18.4",
  slug: "slt-laser-vs-glaucoma-eye-drops",
  title: "SLT Laser vs Lifelong Eye Drops: Can Laser Reduce Your Drop Burden?",
  seoTitle: "SLT Laser vs Glaucoma Eye Drops | Mungale Eye Hospital",
  metaDescription: "SLT laser can lower eye pressure and may reduce the need for glaucoma drops. Learn how it works, who it suits, how long it lasts and what to expect.",
  topics: ["eye-health"],
  cluster: "glaucoma-drops",
  pillarSlug: "glaucoma-eye-drops-guide",
  order: 4,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-24",
  cover: {
    src: "/images/blog/slt-laser-vs-glaucoma-eye-drops-cover.svg",
    width: 1280,
    height: 720,
    alt: "Laser bolt icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Life With Glaucoma Eye Drops: Using, Managing and Sticking to Treatment", target: "link:18.0" },
    { label: "Missed a Glaucoma Eye Drop Dose? What Happens and What to Do", target: "link:18.3" },
    { label: "Side Effects of Glaucoma Eye Drops and What to Do About Them", target: "link:18.2" },
    { label: "Types of Glaucoma: Open-Angle, Angle-Closure, Normal-Tension and Secondary", target: "link:17.0" },
  ],
};
