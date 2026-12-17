import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 13.1 - Myopia in Children cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "13.1",
  slug: "child-spectacle-number-increasing",
  title: "Why Is My Child's Spectacle Number Increasing Every Year?",
  seoTitle: "Why Is My Child's Number Increasing? | Mungale Eye Hospital",
  metaDescription: "If your child's spectacle number keeps increasing, eye growth is usually the reason. Learn the causes, what is normal and what parents can do to help.",
  topics: ["eye-health"],
  cluster: "myopia-children",
  pillarSlug: "myopia-in-children-causes-control",
  order: 1,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-07",
  cover: {
    src: "/images/blog/child-spectacle-number-increasing-cover.svg",
    width: 1280,
    height: 720,
    alt: "Rising trend arrow icon",
  },
  readMinutes: 4,
  keepReading: [
    { label: "Myopia in Children: Causes, Progression and Myopia Control", target: "link:13.0" },
    { label: "Low-Dose Atropine Eye Drops for Myopia Control: How They Work", target: "link:13.2" },
    { label: "Screen Time, Outdoor Play and Myopia: What Parents Should Know", target: "link:13.4" },
  ],
};
