import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 15.2 - Eye Allergies cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "15.2",
  slug: "vernal-keratoconjunctivitis-children",
  title: "Vernal Keratoconjunctivitis (VKC) in Children: Symptoms and Treatment",
  seoTitle: "VKC in Children: Symptoms, Treatment | Mungale Eye Hospital",
  metaDescription: "Vernal keratoconjunctivitis is a severe eye allergy in children. Learn the symptoms, how VKC affects the cornea, treatment options and long-term care.",
  topics: ["eye-health"],
  cluster: "eye-allergies",
  pillarSlug: "eye-allergies-causes-symptoms-treatment",
  order: 2,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-12",
  cover: {
    src: "/images/blog/vernal-keratoconjunctivitis-children-cover.svg",
    width: 1280,
    height: 720,
    alt: "Child icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Eye Allergies: Itchy Eyes, Allergic Conjunctivitis and Long-Term Care", target: "link:15.0" },
    { label: "Eye Rubbing and Keratoconus: Why Allergic Kids Must Stop Rubbing", target: "link:15.3" },
    { label: "Anti-Allergy Eye Drops: Antihistamines, Mast Cell Stabilisers and Steroids", target: "link:15.4" },
    { label: "Keratoconus: Symptoms, Causes, Diagnosis and Treatment", target: "/blog/keratoconus-symptoms-causes-diagnosis-treatment/" },
  ],
};
