import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 16.0 - Eye Injuries and Eye Emergencies cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "16.0",
  slug: "eye-injury-first-aid-eye-emergencies",
  role: "pillar",
  title: "Eye Injuries and Eye Emergencies: First Aid and When to Rush to a Doctor",
  seoTitle: "Eye Injury First Aid and Emergencies | Mungale Eye Hospital",
  metaDescription: "Eye injury first aid for chemical splashes, scratches, foreign bodies and blows to the eye, plus the warning signs that mean you need urgent eye care.",
  topics: ["eye-health"],
  cluster: "eye-injuries",
  pillarSlug: "eye-injury-first-aid-eye-emergencies",
  order: 0,
  treatmentPage: "",
  reviewedBy: ["sachin", "meeta"],
  reviewConfirmed: true,
  date: "2026-12-16",
  cover: {
    src: "/images/blog/eye-injury-first-aid-eye-emergencies-cover.svg",
    width: 1280,
    height: 720,
    alt: "Siren icon",
  },
  readMinutes: 15,
  keepReading: [
    { label: "Corneal Ulcer & Keratitis: Symptoms & Treatment", target: "/blog/corneal-ulcer-keratitis-symptoms-treatment/" },
    { label: "Conjunctivitis (Eye Flu): Types, Symptoms and Treatment", target: "link:14.0" },
  ],
};
