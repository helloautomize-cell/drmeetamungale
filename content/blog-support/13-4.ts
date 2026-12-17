import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 13.4 - Myopia in Children cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "13.4",
  slug: "screen-time-outdoor-play-myopia-children",
  title: "Screen Time, Outdoor Play and Myopia: What Parents Should Know",
  seoTitle: "Screen Time, Outdoor Play and Myopia | Mungale Eye Hospital",
  metaDescription: "How do screen time and outdoor play affect myopia in children? Learn what research suggests and simple daily habits that may help protect your child's vision.",
  topics: ["eye-health"],
  cluster: "myopia-children",
  pillarSlug: "myopia-in-children-causes-control",
  order: 4,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-10",
  cover: {
    src: "/images/blog/screen-time-outdoor-play-myopia-children-cover.svg",
    width: 1280,
    height: 720,
    alt: "Trees icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Myopia in Children: Causes, Progression and Myopia Control", target: "link:13.0" },
    { label: "Why Is My Child's Spectacle Number Increasing Every Year?", target: "link:13.1" },
    { label: "Signs Your Child Needs an Eye Test (and the Right Age for the First One)", target: "link:13.5" },
  ],
};
