import type { BlogPostMeta, BlogTopic } from "@/content/blog";
import type { BlogBlock } from "@/content/blog-bodies";
import type { ReviewerKey } from "@/content/doctors";

// ─── Blog support articles — META-ONLY registry ───────────────────────────────────────
// Doctor-written support articles, one file per article in this folder,
// registered in SUPPORT_ARTICLES below. Each file exports a
// SupportArticleMetaSource: metadata only — the `blocks` body lives in
// bodies/N-X.ts so post lists and related-article picks (which reach
// client bundles) never ship article text as JavaScript.
//
// Anything that needs compiled bodies or link overlays imports from
// ./compiled — that module is server-only.
//
// Sibling links use the special href "link:N" (N = queue number, e.g.
// link:1.3). At compile time N resolves to /blog/<slug>/ ONLY when that
// article is registered below; otherwise the anchor degrades to plain
// text, so links activate automatically when a sibling ships later.
// Ordinary internal hrefs pass through unchanged.

export type ClusterId =
  | "cataract"
  | "glaucoma"
  | "keratoconus"
  | "corneal-transplant"
  | "dry-eye"
  | "pterygium"
  | "corneal-ulcer"
  | "diabetic-retinopathy"
  | "lasik"
  | "eye-checkup"
  | "contact-lenses"
  | "spectacle-lenses"
  | "myopia-children"
  | "conjunctivitis"
  | "eye-allergies"
  | "eye-injuries"
  | "glaucoma-types"
  | "glaucoma-drops"
  | "after-cataract-surgery"
  | "fuchs-dystrophy";

export interface KeepReadingSource {
  label: string;
  /** "link:N" (queue number) or a normal internal path. */
  target: string;
}

export interface SupportArticleSource {
  number: string; // "1.1"
  slug: string;
  /** Defaults to "support". A pillar guide that ships through this
      pipeline sets "pillar" (order 0, pillarSlug = its own slug). */
  role?: "pillar" | "support";
  title: string; // H1
  seoTitle: string; // full <title>, ≤60 chars incl. " | Mungale Eye Hospital"
  metaDescription: string; // 120-160 chars
  topics: BlogTopic[];
  cluster: ClusterId;
  pillarSlug: string;
  order: number;
  treatmentPage: string; // treatment slug
  reviewedBy: ReviewerKey | ReviewerKey[]; // applied only once confirmed
  reviewConfirmed: boolean;
  date: string; // YYYY-MM-DD, India
  cover: { src: string; width: number; height: number; alt: string };
  blocks: BlogBlock[];
  keepReading?: KeepReadingSource[];
}

/** What each N-X.ts file exports — every source field except `blocks`,
    plus the read time baked at authoring time (verified against the real
    word count at build in ./compiled). */
export type SupportArticleMetaSource = Omit<SupportArticleSource, "blocks"> & {
  readMinutes: number;
};

// Articles are imported and registered here as each one is delivered.
import { article as a1_1 } from "./1-1";
import { article as a1_2 } from "./1-2";
import { article as a1_3 } from "./1-3";
import { article as a1_4 } from "./1-4";
import { article as a1_5 } from "./1-5";
import { article as a2_1 } from "./2-1";
import { article as a2_2 } from "./2-2";
import { article as a2_3 } from "./2-3";
import { article as a2_4 } from "./2-4";
import { article as a2_5 } from "./2-5";
import { article as a3_1 } from "./3-1";
import { article as a3_2 } from "./3-2";
import { article as a3_3 } from "./3-3";
import { article as a3_4 } from "./3-4";
import { article as a3_5 } from "./3-5";
import { article as a4_1 } from "./4-1";
import { article as a4_2 } from "./4-2";
import { article as a4_3 } from "./4-3";
import { article as a4_4 } from "./4-4";
import { article as a4_5 } from "./4-5";
import { article as a5_1 } from "./5-1";
import { article as a5_2 } from "./5-2";
import { article as a5_3 } from "./5-3";
import { article as a5_4 } from "./5-4";
import { article as a5_5 } from "./5-5";
import { article as a6_1 } from "./6-1";
import { article as a6_2 } from "./6-2";
import { article as a6_3 } from "./6-3";
import { article as a6_4 } from "./6-4";
import { article as a6_5 } from "./6-5";
import { article as a7_1 } from "./7-1";
import { article as a7_2 } from "./7-2";
import { article as a7_3 } from "./7-3";
import { article as a7_4 } from "./7-4";
import { article as a7_5 } from "./7-5";
import { article as a8_1 } from "./8-1";
import { article as a8_2 } from "./8-2";
import { article as a8_3 } from "./8-3";
import { article as a8_4 } from "./8-4";
import { article as a8_5 } from "./8-5";
import { article as a9_1 } from "./9-1";
import { article as a9_2 } from "./9-2";
import { article as a9_3 } from "./9-3";
import { article as a9_4 } from "./9-4";
import { article as a9_5 } from "./9-5";
import { article as a10_1 } from "./10-1";
import { article as a10_2 } from "./10-2";
import { article as a10_3 } from "./10-3";
import { article as a10_4 } from "./10-4";
import { article as a10_5 } from "./10-5";
import { article as a11_0 } from "./11-0";
import { article as a11_1 } from "./11-1";
import { article as a11_2 } from "./11-2";
import { article as a11_3 } from "./11-3";
import { article as a11_4 } from "./11-4";
import { article as a11_5 } from "./11-5";
import { article as a12_0 } from "./12-0";
import { article as a12_1 } from "./12-1";
import { article as a12_2 } from "./12-2";
import { article as a12_3 } from "./12-3";
import { article as a12_4 } from "./12-4";
import { article as a12_5 } from "./12-5";
import { article as a13_0 } from "./13-0";
import { article as a13_1 } from "./13-1";
import { article as a13_2 } from "./13-2";
import { article as a13_3 } from "./13-3";
import { article as a13_4 } from "./13-4";
import { article as a13_5 } from "./13-5";
import { article as a14_0 } from "./14-0";
import { article as a14_1 } from "./14-1";
import { article as a14_2 } from "./14-2";
import { article as a14_3 } from "./14-3";
import { article as a14_4 } from "./14-4";
import { article as a14_5 } from "./14-5";
import { article as a15_0 } from "./15-0";
import { article as a15_1 } from "./15-1";
import { article as a15_2 } from "./15-2";
import { article as a15_3 } from "./15-3";
import { article as a15_4 } from "./15-4";
import { article as a15_5 } from "./15-5";
import { article as a16_0 } from "./16-0";
import { article as a16_1 } from "./16-1";
import { article as a16_2 } from "./16-2";
import { article as a16_3 } from "./16-3";
import { article as a16_4 } from "./16-4";
import { article as a16_5 } from "./16-5";
import { article as a17_0 } from "./17-0";
import { article as a17_1 } from "./17-1";
import { article as a17_2 } from "./17-2";
import { article as a17_3 } from "./17-3";
import { article as a17_4 } from "./17-4";
import { article as a17_5 } from "./17-5";
import { article as a18_0 } from "./18-0";
import { article as a18_1 } from "./18-1";
import { article as a18_2 } from "./18-2";
import { article as a18_3 } from "./18-3";
import { article as a18_4 } from "./18-4";
import { article as a18_5 } from "./18-5";
import { article as a19_0 } from "./19-0";
import { article as a19_1 } from "./19-1";
import { article as a19_2 } from "./19-2";
import { article as a19_3 } from "./19-3";
import { article as a19_4 } from "./19-4";
import { article as a19_5 } from "./19-5";
import { article as a20_0 } from "./20-0";
import { article as a20_1 } from "./20-1";
import { article as a20_2 } from "./20-2";
import { article as a20_3 } from "./20-3";
import { article as a20_4 } from "./20-4";
import { article as a20_5 } from "./20-5";

export const supportMetaSources: SupportArticleMetaSource[] = [a1_1, a1_2, a1_3, a1_4, a1_5, a2_1, a2_2, a2_3, a2_4, a2_5, a3_1, a3_2, a3_3, a3_4, a3_5, a4_1, a4_2, a4_3, a4_4, a4_5, a5_1, a5_2, a5_3, a5_4, a5_5, a6_1, a6_2, a6_3, a6_4, a6_5, a7_1, a7_2, a7_3, a7_4, a7_5, a8_1, a8_2, a8_3, a8_4, a8_5, a9_1, a9_2, a9_3, a9_4, a9_5, a10_1, a10_2, a10_3, a10_4, a10_5, a11_0, a11_1, a11_2, a11_3, a11_4, a11_5, a12_0, a12_1, a12_2, a12_3, a12_4, a12_5, a13_0, a13_1, a13_2, a13_3, a13_4, a13_5, a14_0, a14_1, a14_2, a14_3, a14_4, a14_5, a15_0, a15_1, a15_2, a15_3, a15_4, a15_5, a16_0, a16_1, a16_2, a16_3, a16_4, a16_5, a17_0, a17_1, a17_2, a17_3, a17_4, a17_5, a18_0, a18_1, a18_2, a18_3, a18_4, a18_5, a19_0, a19_1, a19_2, a19_3, a19_4, a19_5, a20_0, a20_1, a20_2, a20_3, a20_4, a20_5];

function buildMeta(src: SupportArticleMetaSource): BlogPostMeta {
  return {
    slug: src.slug,
    title: src.title,
    url: `/blog/${src.slug}/`,
    coverImage: src.cover.src,
    coverWidth: src.cover.width,
    coverHeight: src.cover.height,
    coverAlt: src.cover.alt,
    date: src.date,
    excerpt: src.metaDescription,
    readMinutes: src.readMinutes,
    topics: src.topics,
    // Reviewer fields populate ONLY once reviewConfirmed — until then the
    // byline reads "Published by Mungale Eye Hospital" and the schema
    // carries no reviewedBy (see page.tsx / seo.ts gates).
    reviewedBy: src.reviewConfirmed ? src.reviewedBy : undefined,
    reviewedOn: src.reviewConfirmed ? src.date : undefined,
    role: src.role ?? "support",
    cluster: src.cluster,
    pillarSlug: src.pillarSlug,
    supportNumber: src.number,
    seoTitle: src.seoTitle,
    metaDescription: src.metaDescription,
    reviewConfirmed: src.reviewConfirmed,
    treatmentPage: src.treatmentPage,
  };
}

export const supportMetas: BlogPostMeta[] = supportMetaSources.map(buildMeta);

const metaBySlug = new Map(supportMetas.map((m) => [m.slug, m]));
const metaByNumber = new Map(supportMetaSources.map((s) => [s.number, s]));

export function getSupportMeta(slug: string): BlogPostMeta | undefined {
  return metaBySlug.get(slug);
}

export function slugForNumber(n: string): string | undefined {
  return metaByNumber.get(n)?.slug;
}

/** Published support metas of one cluster, in queue order. */
export function supportsForCluster(cluster: ClusterId): BlogPostMeta[] {
  return supportMetaSources
    .filter((s) => s.cluster === cluster && s.role !== "pillar")
    .sort((a, b) => a.order - b.order)
    .map(buildMeta);
}

/** Other published siblings of a support article, in queue order. */
export function siblingsOf(slug: string): BlogPostMeta[] {
  const src = supportMetaSources.find((s) => s.slug === slug);
  if (!src) return [];
  return supportsForCluster(src.cluster).filter((m) => m.slug !== slug);
}

// ─── 3.10: treatment page "Related articles" picks ─────────────────────────────────────
// Cluster → the published support slugs that belong on each treatment
// page, per the queue spec. Existing picks stay as fallback/fill in the
// call sites; the final list is capped at 3 there.
export function supportSlugsForTreatment(treatmentSlug: string): string[] {
  const slugs = supportMetaSources
    .filter((s) => s.treatmentPage === treatmentSlug)
    .sort((a, b) => parseFloat(a.number) - parseFloat(b.number))
    .map((s) => s.slug);
  switch (treatmentSlug) {
    case "cataract-surgery":
      return ["cataract-surgery-guide", ...slugs];
    case "glaucoma-treatments":
      return [...slugs, "glaucoma-symptoms-causes-treatment"];
    default:
      return slugs;
  }
}
