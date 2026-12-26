import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 19.4 - After Cataract Surgery cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "19.4",
  slug: "cataract-surgery-glaucoma-patients",
  title: "Cataract Surgery in Glaucoma Patients: Risks, Benefits and Combined Surgery",
  seoTitle: "Cataract Surgery With Glaucoma | Mungale Eye Hospital",
  metaDescription: "Cataract surgery in glaucoma patients needs careful planning. Learn the benefits, risks, combined surgery options and what to expect for eye pressure.",
  topics: ["eye-health"],
  cluster: "after-cataract-surgery",
  pillarSlug: "after-cataract-surgery-long-term-care",
  order: 4,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-19",
  cover: {
    src: "/images/blog/cataract-surgery-glaucoma-patients-cover.svg",
    width: 1280,
    height: 720,
    alt: "Pressure gauge icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "After Cataract Surgery: Long-Term Vision, Complications and Follow-Up Care", target: "link:19.0" },
    { label: "Types of Glaucoma: Open-Angle, Angle-Closure, Normal-Tension and Secondary", target: "link:17.0" },
    { label: "Life With Glaucoma Eye Drops: Using, Managing and Sticking to Treatment", target: "link:18.0" },
  ],
};
