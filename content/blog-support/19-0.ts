import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 19.0 - After Cataract Surgery cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "19.0",
  slug: "after-cataract-surgery-long-term-care",
  role: "pillar",
  title: "After Cataract Surgery: Long-Term Vision, Complications and Follow-Up Care",
  seoTitle: "Life After Cataract Surgery: Care | Mungale Eye Hospital",
  metaDescription: "What to expect after cataract surgery beyond the first weeks: long-term vision, glasses, common late problems like PCO, and when to see your eye doctor.",
  topics: ["eye-health"],
  cluster: "after-cataract-surgery",
  pillarSlug: "after-cataract-surgery-long-term-care",
  order: 0,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-15",
  cover: {
    src: "/images/blog/after-cataract-surgery-long-term-care-cover.svg",
    width: 1280,
    height: 720,
    alt: "Calendar check icon",
  },
  readMinutes: 14,
  keepReading: [
    { label: "Cataract Surgery Recovery: Week by Week Guide", target: "/blog/cataract-surgery-recovery-week-by-week/" },
    { label: "Cataract Lens Types: Which IOL Is Right for You?", target: "/blog/cataract-lens-types-monofocal-toric-multifocal-edof/" },
  ],
};
