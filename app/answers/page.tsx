import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { RevealNow } from "@/components/ui/motion";
import { answers, answersByTopic, ANSWERS_PUBLISHED } from "@/content/answers";
import { breadcrumbJsonLd, canonical } from "@/content/seo";
import { siteConfig } from "@/content/site";

const TITLE = "Patient Answers: Eye Questions Answered by Our Doctors";
const DESCRIPTION =
  "Doctor-reviewed answers to common eye questions in Vadodara: cornea, dry eye, glaucoma, cataract, eye tests, glasses and lenses, and planning your visit.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonical("/answers/") },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: canonical("/answers/"),
    siteName: siteConfig.name,
    type: "website",
  },
};

// ─── /answers/ — patient answer hub ───────────────────────────────────
// Lists every answer page by topic. Same compact hero and row styling as
// /faqs/ and the blog's guide lists — no new visual language.
export default function AnswersHubPage() {
  const groups = answersByTopic();
  const base = canonical("");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": canonical("/answers/") + "#collection",
          url: canonical("/answers/"),
          name: TITLE,
          description: DESCRIPTION,
          inLanguage: "en-IN",
          isPartOf: { "@id": base + "/#website" },
          publisher: { "@id": base + "/#clinic" },
          dateModified: ANSWERS_PUBLISHED,
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: answers.length,
            itemListElement: answers.map((a, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: canonical(a.url),
              name: a.title,
            })),
          },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "Home", href: "/" },
          { label: "Patient Answers", href: "/answers/" },
        ])}
      />

      <section className="bg-background">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 pt-4 lg:pt-6 pb-8 lg:pb-10">
          <RevealNow>
            <nav aria-label="Breadcrumb">
              <p className="font-body-md text-body-md text-on-surface-variant">
                <Link href="/" className="hover:text-on-surface transition-colors">Home</Link>
                <span aria-hidden="true" className="mx-2 text-secondary/30">/</span>
                <span aria-current="page" className="text-on-surface">Patient Answers</span>
              </p>
            </nav>
            <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
              Resources
            </p>
            <h1 className="mt-3 font-display-hero text-on-surface tracking-[-0.015em] leading-[1.05] text-[38px] sm:text-[48px] lg:text-[56px]">
              Patient answers.
            </h1>
            <p className="mt-4 max-w-[60ch] font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Clear answers to the questions patients ask us most, each medically
              reviewed by Dr. Sachin Mungale or Dr. Meeta Mungale. For questions about
              appointments and records, see our <Link href="/faqs/" className="font-semibold text-on-surface underline decoration-primary-fixed/60 underline-offset-4 hover:decoration-primary-fixed">FAQs</Link>.
            </p>
          </RevealNow>
        </div>
      </section>

      <section aria-label="Answers by topic" className="bg-background">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
          <div className="max-w-4xl space-y-12">
            {groups.map((g) => (
              <section key={g.topic} aria-label={g.topic}>
                <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">{g.topic}</h2>
                <div className="mt-4 border-t border-secondary/10">
                  {g.items.map((a) => (
                    <Link
                      key={a.slug}
                      href={a.url}
                      className="group flex items-center justify-between gap-6 border-b border-secondary/10 py-5"
                    >
                      <span className="flex-1">
                        <span className="block font-title-md text-title-md text-on-surface font-bold group-hover:text-primary transition-colors">
                          {a.title}
                        </span>
                        <span className="mt-1 block font-body-sm text-body-sm text-on-surface-variant">
                          {a.excerpt}
                        </span>
                      </span>
                      <ArrowRight className="w-5 h-5 text-primary shrink-0 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
