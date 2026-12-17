import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 13.0 - Myopia in Children cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "13.0",
  slug: "myopia-in-children-causes-control",
  role: "pillar",
  title: "Myopia in Children: Causes, Progression and Myopia Control",
  seoTitle: "Myopia in Children: Causes, Control | Mungale Eye Hospital",
  metaDescription: "Myopia in children is rising. Learn the causes, signs and progression of short-sightedness, and the myopia control options parents can discuss with a doctor.",
  topics: ["eye-health"],
  cluster: "myopia-children",
  pillarSlug: "myopia-in-children-causes-control",
  order: 0,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-06",
  cover: {
    src: "/images/blog/myopia-in-children-causes-control-cover.svg",
    width: 1280,
    height: 720,
    alt: "Binoculars icon",
  },
  readMinutes: 14,
  keepReading: [
    { label: "Spectacle Lenses Explained: Choosing the Right Glasses for Your Eyes", target: "link:12.0" },
    { label: "Contact Lenses: Types, Fitting, Care and Safety", target: "link:11.0" },
  ],
};
