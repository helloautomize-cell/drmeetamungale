import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 13.3 - Myopia in Children cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "13.3",
  slug: "myopia-control-glasses-ortho-k-lenses",
  title: "Myopia Control Glasses and Ortho-K Lenses: Options for Children",
  seoTitle: "Myopia Control Glasses and Ortho-K | Mungale Eye Hospital",
  metaDescription: "Myopia control glasses and ortho-K lenses may slow short-sightedness in children. Compare how they work, who they suit and what parents should consider.",
  topics: ["eye-health"],
  cluster: "myopia-children",
  pillarSlug: "myopia-in-children-causes-control",
  order: 3,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-09",
  cover: {
    src: "/images/blog/myopia-control-glasses-ortho-k-lenses-cover.svg",
    width: 1280,
    height: 720,
    alt: "Focus frame icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Myopia in Children: Causes, Progression and Myopia Control", target: "link:13.0" },
    { label: "Low-Dose Atropine Eye Drops for Myopia Control: How They Work", target: "link:13.2" },
    { label: "Signs Your Child Needs an Eye Test (and the Right Age for the First One)", target: "link:13.5" },
  ],
};
