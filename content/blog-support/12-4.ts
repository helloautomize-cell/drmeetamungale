import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 12.4 - Spectacle Lenses cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "12.4",
  slug: "anti-glare-high-index-polycarbonate-lenses",
  title: "Anti-Glare, High-Index and Polycarbonate Lenses: Which Are Worth It?",
  seoTitle: "Anti-Glare, High-Index, Polycarbonate | Mungale Eye Hospital",
  metaDescription: "Anti-glare, high-index and polycarbonate lenses explained, so you know which lens materials and coatings are worth paying for and which suit your eyes.",
  topics: ["eye-health"],
  cluster: "spectacle-lenses",
  pillarSlug: "types-of-spectacle-lenses-guide",
  order: 4,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-11",
  cover: {
    src: "/images/blog/anti-glare-high-index-polycarbonate-lenses-cover.svg",
    width: 1280,
    height: 720,
    alt: "Shield with check mark icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Spectacle Lenses Explained: Choosing the Right Glasses for Your Eyes", target: "link:12.0" },
    { label: "Photochromic Lenses: Pros, Cons and Who Should Choose Them", target: "link:12.3" },
    { label: "Blue Cut Lenses: Do They Really Protect Your Eyes From Screens?", target: "link:12.2" },
  ],
};
