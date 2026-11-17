import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { BlogFaqItem } from "@/components/sections/BlogFaqItem";
import { BlogToc, BlogTocCollapsible, type TocItem } from "@/components/sections/BlogToc";
import { BlogContactCard, BlogDoctorCards } from "@/components/sections/BlogPostRail";
import { TreatmentContactBand, TreatmentCtaBand } from "@/components/sections/TreatmentShell";
import { renderInline, renderSource, stripInline } from "@/components/sections/AnswerRich";
import { JsonLd } from "@/components/seo/JsonLd";
import { MedicalReviewByline, formatReviewDate } from "@/components/seo/MedicalReviewByline";
import { answers, getAnswer, ANSWERS_PUBLISHED, type AnswerPage } from "@/content/answers";
import { reviewerPersons } from "@/content/doctor-schema";
import { breadcrumbJsonLd, canonical } from "@/content/seo";
import { siteConfig } from "@/content/site";

// ─── /answers/[slug]/ — patient answer pages ──────────────────────────
// Same three-rail article layout, byline, reviewer cards, FAQ accordion
// and closing bands as the blog posts (app/blog/[slug]/page.tsx), so the
// answer pages look and behave exactly like the rest of the journal.
// Copy is the doctor-approved text from content/answers/answers.json.

export function generateStaticParams() {
  return answers.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getAnswer((await params).slug);
  if (!a) return { title: "Patient Answers" };
  const url = canonical(a.url);
  return {
    title: { absolute: a.seoTitle },
    description: a.metaDescription,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: a.seoTitle,
      description: a.metaDescription,
      url,
      siteName: siteConfig.name,
      type: "article",
      publishedTime: a.published,
      modifiedTime: a.updated ?? ANSWERS_PUBLISHED,
      images: [
        {
          url: "/images/mungale/og-default.jpg",
          width: 1200,
          height: 630,
          alt: siteConfig.name + " — eye hospital in Kothi, Vadodara",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: a.seoTitle,
      description: a.metaDescription,
      images: ["/images/mungale/og-default.jpg"],
    },
  };
}

function slugifyHeading(text: string, seen: Map<string, number>): string {
  const base =
    stripInline(text)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "section";
  const n = seen.get(base) ?? 0;
  seen.set(base, n + 1);
  return n === 0 ? base : `${base}-${n + 1}`;
}

function answerJsonLd(a: AnswerPage) {
  const url = canonical(a.url);
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...a.schema,
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        url,
        isPartOf: { "@id": url + "#webpage" },
        mainEntity: [
          ...a.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: stripInline(f.a) },
          })),
          ...a.gujarati.map((g) => ({
            "@type": "Question",
            inLanguage: "gu",
            name: g.q,
            acceptedAnswer: { "@type": "Answer", inLanguage: "gu", text: g.a },
          })),
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: breadcrumbJsonLd([
          { label: "Home", href: "/" },
          { label: "Patient Answers", href: "/answers/" },
          { label: a.shortTitle, href: a.url },
        ]).itemListElement,
      },
      ...reviewerPersons(a.reviewedBy),
    ],
  };
}

const ROW =
  "group flex items-center justify-between gap-4 border-b border-secondary/10 py-4";
const ROW_TEXT =
  "font-title-md text-title-md text-on-surface font-bold group-hover:text-primary transition-colors";

export default async function AnswerPageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const a = getAnswer((await params).slug);
  if (!a) notFound();

  const seen = new Map<string, number>();
  const headingIds = a.blocks.map((b) => (b.t === "h2" ? slugifyHeading(b.text, seen) : undefined));
  const extraToc: TocItem[] = [
    { id: "frequently-asked-questions", text: "Frequently asked questions" },
    ...(a.gujarati.length > 0 ? [{ id: "gujarati", text: "ગુજરાતીમાં" }] : []),
  ];
  const tocItems: TocItem[] = [
    ...a.blocks
      .map((b, i) => (b.t === "h2" ? { id: headingIds[i]!, text: stripInline(b.text) } : null))
      .filter((x): x is TocItem => x !== null),
    ...extraToc,
  ];
  const published = formatReviewDate(a.published);
  const relatedAnswers = a.related.filter((r) => r.kind === "answer");
  const relatedPages = a.related.filter((r) => r.kind === "page" && r.href !== a.primaryPage);
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Patient Answers", href: "/answers/" },
    { label: a.shortTitle, href: a.url },
  ];

  return (
    <>
      <JsonLd data={answerJsonLd(a)} />
      <PageHero breadcrumb={crumbs} eyebrow={"Patient Answers · " + a.topic} title={a.title} />

      <article className="py-space-xl bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 min-[1200px]:grid min-[1200px]:grid-cols-[220px_minmax(0,1fr)_320px] min-[1200px]:gap-10">
          <aside className="hidden min-[1200px]:block">
            <div className="sticky top-28">
              <BlogToc items={tocItems} />
            </div>
          </aside>

          <div className="max-w-3xl min-[1200px]:max-w-[720px]">
            <div className="min-[1200px]:hidden">
              <BlogTocCollapsible items={tocItems} />
            </div>
            <div className="mt-6">
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                Written by the {siteConfig.name} team
              </p>
              <MedicalReviewByline reviewedBy={a.reviewedBy} reviewedOn={a.reviewed} />
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 mb-5">
                Published {published}
                {a.updated ? ` · Updated ${formatReviewDate(a.updated)}` : ""} · {a.readMinutes} min read
              </p>
            </div>

            <p className="mb-4 rounded-xl border border-secondary/15 bg-card-white px-5 py-4 font-body-sm text-body-sm text-on-surface-variant">
              <span className="font-semibold text-on-surface">Who this page is for:</span> {a.whoFor}
            </p>
            <p className="mb-8 rounded-xl border border-secondary/15 bg-card-white px-5 py-4 font-body-sm text-body-sm text-on-surface-variant">
              Related on our site:{" "}
              <Link
                href={a.primaryPage}
                className="font-semibold text-on-surface underline decoration-primary-fixed/60 underline-offset-4 hover:decoration-primary-fixed"
              >
                {a.primaryTitle}
              </Link>
            </p>

            <aside
              id="direct-answer"
              className="rounded-xl border border-primary/20 bg-primary-fixed/30 px-5 py-4 mb-8"
            >
              <p className="font-title-md text-title-md text-on-surface font-bold pb-2">Direct answer</p>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {renderInline(a.directAnswer, "da")}
              </p>
            </aside>

            <div className="space-y-5">
              {a.blocks.map((b, i) => {
                const k = "b" + i;
                switch (b.t) {
                  case "h2":
                    return (
                      <h2
                        key={k}
                        id={headingIds[i]}
                        className="font-headline-sm text-headline-sm text-on-surface font-bold pt-4 scroll-mt-28"
                      >
                        {renderInline(b.text, k)}
                      </h2>
                    );
                  case "h3":
                    return (
                      <h3 key={k} className="font-title-md text-title-md text-on-surface font-bold pt-2">
                        {renderInline(b.text, k)}
                      </h3>
                    );
                  case "callout":
                    return (
                      <aside key={k} className="rounded-xl border border-primary/20 bg-primary-fixed/30 px-5 py-4">
                        {b.title && (
                          <p className="font-title-md text-title-md text-on-surface font-bold pb-2">{b.title}</p>
                        )}
                        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                          {renderInline(b.md, k)}
                        </p>
                      </aside>
                    );
                  case "ul":
                    return (
                      <ul key={k} className="ml-5 list-disc space-y-3">
                        {b.items.map((it, j) => (
                          <li key={j} className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                            {renderInline(it, k + "-" + j)}
                          </li>
                        ))}
                      </ul>
                    );
                  case "ol":
                    return (
                      <ol key={k} className="ml-5 list-decimal space-y-3">
                        {b.items.map((it, j) => (
                          <li key={j} className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                            {renderInline(it, k + "-" + j)}
                          </li>
                        ))}
                      </ol>
                    );
                  case "table":
                    return (
                      <div key={k} className="overflow-x-auto -mx-1 px-1 py-2">
                        <table className="w-full min-w-[560px] border-collapse text-left">
                          <thead>
                            <tr className="border-b-2 border-secondary/70">
                              {b.head.map((h, hi) => (
                                <th
                                  key={hi}
                                  scope="col"
                                  className="py-3 pr-5 font-title-md text-title-md text-on-surface font-bold leading-snug last:pr-0"
                                >
                                  {renderInline(h, k + "-h" + hi)}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {b.rows.map((row, ri) => (
                              <tr key={ri} className="border-b border-secondary/10 last:border-b-0">
                                {row.map((cell, ci) => (
                                  <td
                                    key={ci}
                                    className="py-3 pr-5 font-body-md text-body-md text-on-surface-variant leading-relaxed last:pr-0 align-top"
                                  >
                                    {renderInline(cell, k + "-" + ri + "-" + ci)}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  default:
                    return (
                      <p key={k} className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        {renderInline(b.md, k)}
                      </p>
                    );
                }
              })}

              <section className="pt-4">
                <h2
                  id="frequently-asked-questions"
                  className="font-headline-sm text-headline-sm text-on-surface font-bold pb-2 scroll-mt-28"
                >
                  Frequently asked questions
                </h2>
                <div className="border-t border-secondary/10">
                  {a.faqs.map((f, qi) => (
                    <BlogFaqItem key={qi} title={f.q}>
                      <p>{renderInline(f.a, "faq" + qi)}</p>
                    </BlogFaqItem>
                  ))}
                </div>
              </section>

              {a.gujarati.length > 0 && (
                <section aria-label="ગુજરાતીમાં" lang="gu" className="pt-4">
                  <h2
                    id="gujarati"
                    className="font-headline-sm text-headline-sm text-on-surface font-bold pb-2 scroll-mt-28"
                  >
                    ગુજરાતીમાં
                  </h2>
                  <div className="border-t border-secondary/10">
                    {a.gujarati.map((g, gi) => (
                      <BlogFaqItem key={gi} title={g.q}>
                        <p>{g.a}</p>
                      </BlogFaqItem>
                    ))}
                  </div>
                </section>
              )}

              {a.relatedQuestions.length > 0 && (
                <section aria-label="Related questions this page covers" className="pt-4">
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold pb-3">
                    Related questions this page covers
                  </h2>
                  <ul className="ml-5 list-disc space-y-2">
                    {a.relatedQuestions.map((q) => (
                      <li key={q} className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        {q}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <section aria-label="Author and medical reviewer" className="mt-12 pt-8 border-t border-secondary/10">
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-4">
                Author and medical reviewer
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">{a.authorNote}</p>
            </section>

            {a.sources.length > 0 && (
              <section aria-label="Sources" className="mt-10 pt-8 border-t border-secondary/10">
                <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-4">Sources</h2>
                <ol className="list-decimal ml-5 space-y-2 font-body-sm text-body-sm text-on-surface-variant">
                  {a.sources.map((s, si) => (
                    <li key={si}>{renderSource(s, "src" + si)}</li>
                  ))}
                </ol>
              </section>
            )}

            <div className="min-[1200px]:hidden mt-10 space-y-6">
              <BlogDoctorCards reviewedBy={a.reviewedBy} />
              <BlogContactCard />
            </div>
          </div>

          <aside className="hidden min-[1200px]:block">
            <div className="sticky top-28 space-y-6 max-h-[calc(100vh-9rem)] overflow-y-auto overscroll-contain">
              <BlogDoctorCards reviewedBy={a.reviewedBy} />
              <BlogContactCard />
            </div>
          </aside>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="min-[1200px]:ml-[260px] min-[1200px]:mr-[360px]">
            {relatedAnswers.length > 0 && (
              <nav aria-label="Related pages" className="mt-14 pt-8 border-t border-border-light">
                <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-6">Related pages</h2>
                <div>
                  {relatedAnswers.map((r) => (
                    <Link key={r.href} href={r.href} className={ROW}>
                      <span className={ROW_TEXT}>{r.label}</span>
                      <ArrowRight className="w-5 h-5 text-primary shrink-0 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ))}
                </div>
              </nav>
            )}

            {relatedPages.length > 0 && (
              <nav aria-label="Also on our site" className="mt-10 pt-8 border-t border-border-light">
                <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-6">Also on our site</h2>
                <div>
                  {relatedPages.map((r) => (
                    <Link key={r.href} href={r.href} className={ROW}>
                      <span className={ROW_TEXT}>{r.label}</span>
                      <ArrowRight className="w-5 h-5 text-primary shrink-0 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ))}
                </div>
              </nav>
            )}

            <div className="mt-10">
              <Link
                href="/answers/"
                className="font-semibold text-on-surface underline decoration-primary-fixed/60 underline-offset-4 hover:decoration-primary-fixed"
              >
                All patient answers
              </Link>
            </div>

            <TreatmentCtaBand />
            <TreatmentContactBand />
          </div>
        </div>
        <div aria-hidden="true" className="h-16 lg:hidden" />
      </article>
    </>
  );
}
