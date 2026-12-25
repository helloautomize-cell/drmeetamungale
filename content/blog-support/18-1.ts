import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 18.1 - Glaucoma Eye Drops cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "18.1",
  slug: "how-to-put-eye-drops-correctly",
  title: "How to Put Eye Drops Correctly: Technique, Timing and Gaps Between Drops",
  seoTitle: "How to Put Eye Drops Correctly | Mungale Eye Hospital",
  metaDescription: "Learn how to put eye drops in correctly: step-by-step technique, why to press the inner corner, how long to wait between drops and tips for shaky hands.",
  topics: ["eye-health"],
  cluster: "glaucoma-drops",
  pillarSlug: "glaucoma-eye-drops-guide",
  order: 1,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-21",
  cover: {
    src: "/images/blog/how-to-put-eye-drops-correctly-cover.svg",
    width: 1280,
    height: 720,
    alt: "Helping hand icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Life With Glaucoma Eye Drops: Using, Managing and Sticking to Treatment", target: "link:18.0" },
    { label: "Side Effects of Glaucoma Eye Drops and What to Do About Them", target: "link:18.2" },
    { label: "Missed a Glaucoma Eye Drop Dose? What Happens and What to Do", target: "link:18.3" },
  ],
};
