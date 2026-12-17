import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 13.5 - Myopia in Children cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "13.5",
  slug: "signs-child-needs-eye-test",
  title: "Signs Your Child Needs an Eye Test (and the Right Age for the First One)",
  seoTitle: "Signs Your Child Needs an Eye Test | Mungale Eye Hospital",
  metaDescription: "Learn the common signs your child needs an eye test, from squinting to headaches, and the right age for a first full eye examination.",
  topics: ["eye-health"],
  cluster: "myopia-children",
  pillarSlug: "myopia-in-children-causes-control",
  order: 5,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-11",
  cover: {
    src: "/images/blog/signs-child-needs-eye-test-cover.svg",
    width: 1280,
    height: 720,
    alt: "Clipboard with check mark icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Myopia in Children: Causes, Progression and Myopia Control", target: "link:13.0" },
    { label: "Screen Time, Outdoor Play and Myopia: What Parents Should Know", target: "link:13.4" },
    { label: "Viral vs Bacterial vs Allergic Conjunctivitis: How to Tell the Difference", target: "link:14.1" },
  ],
};
