import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 15.4 - Eye Allergies cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "15.4",
  slug: "anti-allergy-eye-drops-types-uses",
  title: "Anti-Allergy Eye Drops: Antihistamines, Mast Cell Stabilisers and Steroids",
  seoTitle: "Anti-Allergy Eye Drops Explained | Mungale Eye Hospital",
  metaDescription: "Anti-allergy eye drops include antihistamines, mast cell stabilisers and steroids. Learn how each works, when to use them and which need a doctor's guidance.",
  topics: ["eye-health"],
  cluster: "eye-allergies",
  pillarSlug: "eye-allergies-causes-symptoms-treatment",
  order: 4,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-14",
  cover: {
    src: "/images/blog/anti-allergy-eye-drops-types-uses-cover.svg",
    width: 1280,
    height: 720,
    alt: "Dropper icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Eye Allergies: Itchy Eyes, Allergic Conjunctivitis and Long-Term Care", target: "link:15.0" },
    { label: "Vernal Keratoconjunctivitis (VKC) in Children: Symptoms and Treatment", target: "link:15.2" },
    { label: "Why Do My Eyes Itch So Much? Common Allergy Triggers in Indian Homes", target: "link:15.1" },
  ],
};
