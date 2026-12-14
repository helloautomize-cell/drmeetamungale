import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 12.5 - Spectacle Lenses cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "12.5",
  slug: "headache-with-new-glasses-adjustment",
  title: "Headache With New Glasses: How Long Is Adjustment Normal?",
  seoTitle: "Headache With New Glasses: How Long? | Mungale Eye Hospital",
  metaDescription: "A headache with new glasses is common in the first few days. Learn why it happens, how long adjustment usually takes and when to get your glasses rechecked.",
  topics: ["eye-health"],
  cluster: "spectacle-lenses",
  pillarSlug: "types-of-spectacle-lenses-guide",
  order: 5,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-12",
  cover: {
    src: "/images/blog/headache-with-new-glasses-adjustment-cover.svg",
    width: 1280,
    height: 720,
    alt: "Head and brain icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Spectacle Lenses Explained: Choosing the Right Glasses for Your Eyes", target: "link:12.0" },
    { label: "Progressive vs Bifocal Lenses: Which Is Better After 40?", target: "link:12.1" },
    { label: "Contact Lenses: Types, Fitting, Care and Safety", target: "link:11.0" },
  ],
};
