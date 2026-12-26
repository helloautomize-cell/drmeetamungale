import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 20.1 - Fuchs' Dystrophy cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "20.1",
  slug: "morning-blurry-vision-fuchs-dystrophy",
  title: "Blurry Vision in the Morning That Clears by Afternoon: Is It Fuchs' Dystrophy?",
  seoTitle: "Morning Blur: Could It Be Fuchs'? | Mungale Eye Hospital",
  metaDescription: "Blurry vision in the morning that clears by afternoon can be a sign of Fuchs' dystrophy. Learn the causes of morning blur and when to see an eye doctor.",
  topics: ["eye-health"],
  cluster: "fuchs-dystrophy",
  pillarSlug: "fuchs-dystrophy-symptoms-treatment",
  order: 1,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-22",
  cover: {
    src: "/images/blog/morning-blurry-vision-fuchs-dystrophy-cover.svg",
    width: 1280,
    height: 720,
    alt: "Sunrise icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Fuchs' Dystrophy and Corneal Endothelial Disease: Symptoms, Tests and Treatment", target: "link:20.0" },
    { label: "Specular Microscopy: What Your Endothelial Cell Count Means", target: "link:20.2" },
    { label: "Can Dry Eyes Cause Blurry Vision? When to Worry", target: "/blog/can-dry-eyes-cause-blurry-vision/" },
  ],
};
