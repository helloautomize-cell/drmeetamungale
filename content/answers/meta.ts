import type { ReviewerKey } from "@/content/doctors";
import meta from "./meta.json";

// ─── Light answer-page index (client-safe) ─────────────────────────────
// No page bodies — safe to import from client components (treatment
// pages) and shared rails. Full pages live in ./index.ts (server only).

export interface AnswerMeta {
  n: number;
  slug: string;
  url: string;
  shortTitle: string;
  topic: string;
  excerpt: string;
  primaryPage: string;
  supports: string[];
  reviewedBy: ReviewerKey[];
  published: string;
}

export const answerMeta: AnswerMeta[] = meta as unknown as AnswerMeta[];

/** Answer pages that support an existing page (by path), primary first. */
export function answersFor(path: string, limit = 4): AnswerMeta[] {
  const primary = answerMeta.filter((a) => a.primaryPage === path);
  const others = answerMeta.filter((a) => a.primaryPage !== path && a.supports.includes(path));
  return [...primary, ...others].slice(0, limit);
}
