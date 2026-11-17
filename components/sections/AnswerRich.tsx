import React from "react";
import Link from "next/link";

// ─── Inline renderer for answer-page strings ─────────────────────────────
// The approved answer pages carry a tiny Markdown subset: [label](href),
// **bold** and *italic*. Links use the exact classes of the blog
// in-article links so answer pages look identical to blog posts.
const LINK_CLASS =
  "font-semibold text-on-surface underline decoration-primary-fixed/60 underline-offset-4 hover:decoration-primary-fixed";

const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|\*([^*\s][^*]*?)\*/g;

export function renderInline(text: string, keyBase = "r"): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let pos = 0;
  let i = 0;
  for (const m of text.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    if (start > pos) out.push(text.slice(pos, start));
    const key = `${keyBase}-${i++}`;
    if (m[1] !== undefined) {
      out.push(<strong key={key} className="font-semibold text-on-surface">{renderInline(m[1], key)}</strong>);
    } else if (m[2] !== undefined && m[3] !== undefined) {
      const href = m[3];
      const label = renderInline(m[2], key);
      out.push(
        href.startsWith("/") ? (
          <Link key={key} href={href} className={LINK_CLASS}>
            {label}
          </Link>
        ) : (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
            {label}
          </a>
        )
      );
    } else if (m[4] !== undefined) {
      out.push(<em key={key}>{renderInline(m[4], key)}</em>);
    }
    pos = start + m[0].length;
  }
  if (pos < text.length) out.push(text.slice(pos));
  return out;
}

/** Plain text (for JSON-LD answers): drops Markdown, keeps link labels. */
export function stripInline(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*([^*\s][^*]*?)\*/g, "$1");
}

/** Source lines: bare URLs become links. */
export function renderSource(text: string, keyBase = "s"): React.ReactNode[] {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g);
  return parts.map((p, i) =>
    /^https?:\/\//.test(p) ? (
      <a
        key={`${keyBase}-${i}`}
        href={p}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-primary-fixed/60 underline-offset-4 hover:decoration-primary-fixed break-all"
      >
        {p.replace(/^https?:\/\/(www\.)?/, "")}
      </a>
    ) : (
      p
    )
  );
}
