import type { ReviewerKey } from "@/content/doctors";
import data from "./answers.json";

// ─── Patient answer pages (/answers/) ──────────────────────────────────
// 30 doctor-approved answer pages (approved file dated 14 Nov 2026),
// generated into answers.json by scripts/build-answers.py. Content is
// verbatim; only links were resolved (live route, answer page, or plain
// text when the target does not exist) and the structured data re-keyed
// to the answer URLs and the site's own entity @ids.
//
// Body strings are a tiny Markdown subset — [label](href), **bold**,
// *italic* — rendered by components/sections/AnswerRich.tsx.

export type AnswerBlock =
  | { t: "p"; md: string }
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "callout"; title: string; md: string };

export interface AnswerRelated {
  href: string;
  label: string;
  kind: "answer" | "page";
}

export interface AnswerPage {
  n: number;
  slug: string;
  url: string;
  /** Visible H1, verbatim from the approved file. */
  title: string;
  /** Short title from the approved file (lists, cards). */
  shortTitle: string;
  /** Absolute <title>. */
  seoTitle: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  topic: string;
  readMinutes: number;
  reviewedBy: ReviewerKey[];
  reviewStatement: string;
  /** Doctor approval date (YYYY-MM-DD) — shown as the publish date. */
  published: string;
  /** Last medical review (YYYY-MM-DD). */
  reviewed: string;
  /** Set when an older page was moved here and edited (shows "Updated"). */
  updated?: string;
  /** Gujarati questions and answers (Gujarati script). */
  gujarati: { q: string; a: string }[];
  whoFor: string;
  directAnswer: string;
  directAnswerText: string;
  blocks: AnswerBlock[];
  faqs: { q: string; a: string }[];
  relatedQuestions: string[];
  related: AnswerRelated[];
  authorNote: string;
  sources: string[];
  /** Existing page this answer supports (linked near the top). */
  primaryPage: string;
  primaryTitle: string;
  /** Existing pages that link back to this answer. */
  supports: string[];
  schema: Record<string, unknown>[];
}

// Section went live / last reviewed. Per-page publish dates (the doctor
// approval dates, 14 Oct 2026 onwards) live on each page as `published`.
export const ANSWERS_PUBLISHED = "2026-11-17";
export const ANSWERS_REVIEWED = "2026-11-17";

export const answers: AnswerPage[] = data as unknown as AnswerPage[];

// Hub grouping order (topics as written in the approved file).
export const ANSWER_TOPIC_ORDER = [
  "Our Doctors",
  "Plan Your Visit",
  "Eye Care Guides",
  "Eye Tests",
  "Eye Symptoms",
  "Cornea",
  "Dry Eye",
  "Glaucoma",
  "Cataract",
  "Optical and Contact Lenses",
];

export function getAnswer(slug: string): AnswerPage | undefined {
  return answers.find((a) => a.slug === slug);
}

export function answersByTopic(): { topic: string; items: AnswerPage[] }[] {
  const topics = [
    ...ANSWER_TOPIC_ORDER,
    ...new Set(answers.map((a) => a.topic).filter((t) => !ANSWER_TOPIC_ORDER.includes(t))),
  ];
  return topics
    .map((topic) => ({ topic, items: answers.filter((a) => a.topic === topic) }))
    .filter((g) => g.items.length > 0);
}

export { answersFor } from "./meta";
