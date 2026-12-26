import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 19.3 - After Cataract Surgery cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "19.3",
  slug: "glasses-after-cataract-surgery",
  title: "Will I Need Glasses After Cataract Surgery? Reading, Distance and Computer Vision",
  seoTitle: "Glasses After Cataract Surgery? | Mungale Eye Hospital",
  metaDescription: "Will you need glasses after cataract surgery? It depends on your lens type and goals. Learn what to expect for distance, computer and reading vision.",
  topics: ["eye-health"],
  cluster: "after-cataract-surgery",
  pillarSlug: "after-cataract-surgery-long-term-care",
  order: 3,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-18",
  cover: {
    src: "/images/blog/glasses-after-cataract-surgery-cover.svg",
    width: 1280,
    height: 720,
    alt: "Glasses icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "After Cataract Surgery: Long-Term Vision, Complications and Follow-Up Care", target: "link:19.0" },
    { label: "Cataract Lens Types: Which IOL Is Right for You?", target: "/blog/cataract-lens-types-monofocal-toric-multifocal-edof/" },
  ],
};
