import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 13.2 - Myopia in Children cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "13.2",
  slug: "low-dose-atropine-myopia-control",
  title: "Low-Dose Atropine Eye Drops for Myopia Control: How They Work",
  seoTitle: "Low-Dose Atropine for Myopia Control | Mungale Eye Hospital",
  metaDescription: "Low-dose atropine eye drops may slow myopia progression in children. Learn how they work, who they suit, possible side effects and what follow-up involves.",
  topics: ["eye-health"],
  cluster: "myopia-children",
  pillarSlug: "myopia-in-children-causes-control",
  order: 2,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-08",
  cover: {
    src: "/images/blog/low-dose-atropine-myopia-control-cover.svg",
    width: 1280,
    height: 720,
    alt: "Dropper icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Myopia in Children: Causes, Progression and Myopia Control", target: "link:13.0" },
    { label: "Myopia Control Glasses and Ortho-K Lenses: Options for Children", target: "link:13.3" },
    { label: "Why Is My Child's Spectacle Number Increasing Every Year?", target: "link:13.1" },
  ],
};
