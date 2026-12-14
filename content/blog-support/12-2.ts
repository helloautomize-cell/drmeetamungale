import type { SupportArticleMetaSource } from "@/content/blog-support";

// Article 12.2 - Spectacle Lenses cluster. Body adapted from the supplied
// source document; [label](link:N.M) sibling links resolve in the registry
// compiler, plain internal/external hrefs pass through.
export const article: SupportArticleMetaSource = {
  number: "12.2",
  slug: "blue-cut-lenses-benefits-myths",
  title: "Blue Cut Lenses: Do They Really Protect Your Eyes From Screens?",
  seoTitle: "Blue Cut Lenses: Do They Work? | Mungale Eye Hospital",
  metaDescription: "Blue cut lenses are widely sold for screen users. Learn what they can and cannot do, what the evidence says and what actually helps tired eyes.",
  topics: ["eye-health"],
  cluster: "spectacle-lenses",
  pillarSlug: "types-of-spectacle-lenses-guide",
  order: 2,
  treatmentPage: "",
  reviewedBy: "meeta",
  reviewConfirmed: true,
  date: "2026-12-09",
  cover: {
    src: "/images/blog/blue-cut-lenses-benefits-myths-cover.svg",
    width: 1280,
    height: 720,
    alt: "Computer screen icon",
  },
  readMinutes: 5,
  keepReading: [
    { label: "Spectacle Lenses Explained: Choosing the Right Glasses for Your Eyes", target: "link:12.0" },
    { label: "Anti-Glare, High-Index and Polycarbonate Lenses: Which Are Worth It?", target: "link:12.4" },
    { label: "Contact Lens Intolerance: Why Your Lenses Feel Uncomfortable or Dry", target: "link:11.4" },
  ],
};
