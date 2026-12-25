import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 18.5 - Glaucoma Eye Drops cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "18.5",
  slug: "glaucoma-daily-life-lifestyle-tips",
  title: "Glaucoma and Daily Life: Driving, Yoga, Exercise and Caffeine",
  seoTitle: "Glaucoma and Daily Life Tips | Mungale Eye Hospital",
  metaDescription: "Living with glaucoma? Learn how driving, yoga, exercise, caffeine, sleep and screen use may affect your eyes, plus practical lifestyle tips.",
  topics: ["eye-health"],
  cluster: "glaucoma-drops",
  pillarSlug: "glaucoma-eye-drops-guide",
  order: 5,
  treatmentPage: "",
  reviewedBy: "sachin",
  reviewConfirmed: true,
  date: "2026-12-25",
  cover: {
    src: "/images/blog/glaucoma-daily-life-lifestyle-tips-cover.svg",
    width: 1280,
    height: 720,
    alt: "Footsteps icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Life With Glaucoma Eye Drops: Using, Managing and Sticking to Treatment", target: "link:18.0" },
    { label: "Normal-Tension Glaucoma: Optic Nerve Damage With Normal Eye Pressure", target: "link:17.1" },
    { label: "Best Foods for Eye Health: 15 Superfoods to Improve Your Vision Naturally", target: "/blog/best-foods-for-eye-health/" },
  ],
};
