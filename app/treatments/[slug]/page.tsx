import type { Metadata } from "next";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { ContentSection } from "@/components/sections/ContentSection";
import { Card } from "@/components/ui/Card";
import { RelatedTreatments } from "@/components/sections/RelatedTreatments";
import { TreatmentCorneal } from "@/components/sections/TreatmentCorneal";
import { TreatmentCorneaEval } from "@/components/sections/TreatmentCorneaEval";
import { TreatmentGlaucomaTreatments } from "@/components/sections/TreatmentGlaucomaTreatments";
import { TreatmentCataract } from "@/components/sections/TreatmentCataract";
import { TreatmentOptical } from "@/components/sections/TreatmentOptical";
import { TreatmentGlaucomaEval } from "@/components/sections/TreatmentGlaucomaEval";
import { treatments } from "@/content/treatments";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getTreatmentDetail,
  getTreatmentDetailSlugs,
} from "@/content/treatment-details";
import { procedureJsonLd, medicalWebPageJsonLd, breadcrumbJsonLd, canonical } from "@/content/seo";
import { siteConfig } from "@/content/site";
import { MedicalReviewByline } from "@/components/seo/MedicalReviewByline";
import { TreatmentDraftContent } from "@/components/sections/TreatmentDraftContent";
import { RelatedArticles, RelatedAnswers, TreatmentCtaBand } from "@/components/sections/TreatmentShell";
import { supportSlugsForTreatment } from "@/content/blog-support";

// ─── 6.3 /treatments/[slug]/ ×6 ─────────────────────────────────────────
// Bodies VERBATIM from archive/content/pages/<slug>.md (equipment names kept
// exactly). Slugs preserve old WordPress URLs. Related treatments +
// appointment CTA on every page.
export function generateStaticParams() {
  return getTreatmentDetailSlugs().map((slug) => ({ slug }));
}

// Per-page OG images — 1200x630 landscape crops derived from the
// specialty photography per service line (see scripts/build-og-treatments.ts).
const TREATMENT_OG_IMAGES: Record<string, string> = {
  "cataract-surgery": "/images/mungale/og-cataract.jpg",
  "cornea-evaluation": "/images/mungale/og-cornea.jpg",
  "corneal-treatments": "/images/mungale/og-cornea.jpg",
  "glaucoma-evaluation": "/images/mungale/og-glaucoma.jpg",
  "glaucoma-treatments": "/images/mungale/og-glaucoma.jpg",
  "optical-contact-lenses": "/images/mungale/og-optical.jpg",
};

// 120–160-char descriptions — city + call to action, no price claims.
// Pillar and legacy posts to list on generic treatment pages.
const EXTRA_ARTICLES: Record<string, string[]> = {
  "lasik-laser-vision-correction": [
    "lasik-eye-surgery-types-cost-benefits-candidacy",
    "thinking-of-lasik-surgery",
  ],
};

const TREATMENT_TITLES: Record<string, string> = {
  "cataract-surgery": "Cataract Surgery in Vadodara: Phaco, Lens Choice, Recovery",
  "lasik-laser-vision-correction": "LASIK in Vadodara: Contoura, SMILE and PRK In-House",
};

const TREATMENT_DESCRIPTIONS: Record<string, string> = {
  "lasik-laser-vision-correction":
    "LASIK, Contoura Vision, SMILE and PRK at Mungale Eye Hospital, Kothi, Vadodara, after a detailed pre-LASIK check of your cornea and tear film. Book a test.",
  "cataract-surgery":
    "Day-care phaco cataract surgery in Kothi, Vadodara by Dr. Sachin and Dr. Meeta Mungale: tests before surgery, lens options, recovery and cashless cover.",
  "cornea-evaluation":
    "Cornea evaluation in Vadodara — slit-lamp and specialist corneal assessment at Mungale Eye Hospital, Kothi. Book your eye check-up today.",
  "corneal-treatments":
    "Corneal treatments in Vadodara for infections, injuries and keratoconus — specialist cornea care at Mungale Eye Hospital, Kothi. Book a consultation.",
  "glaucoma-evaluation":
    "Glaucoma evaluation in Vadodara — eye pressure, optic nerve and visual field testing at Mungale Eye Hospital, Kothi. Book a screening today.",
  "glaucoma-treatments":
    "Glaucoma treatments in Vadodara — drops, laser and surgical options at Mungale Eye Hospital, Kothi, led by a glaucoma specialist. Book a consultation.",
  "optical-contact-lenses":
    "Optical and contact lenses in Vadodara — glasses and specialty lens fitting at Mungale Eye Hospital, Kothi. Book an appointment for a fitting.",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const detail = getTreatmentDetail((await params).slug);
  if (!detail) return { title: "Treatments" };
  const ogImage = TREATMENT_OG_IMAGES[detail.slug];
  // Doctor-approved absolute titles (17 Nov 2026); others use the template.
  const absolute = TREATMENT_TITLES[detail.slug];
  const title = absolute ?? detail.title + " in Vadodara";
  const description = TREATMENT_DESCRIPTIONS[detail.slug] ?? detail.intro;
  return {
    title: absolute ? { absolute } : title,
    description,
    alternates: { canonical: canonical("/treatments/" + detail.slug + "/") },
    openGraph: ogImage
      ? {
          title,
          description,
          url: canonical("/treatments/" + detail.slug + "/"),
          siteName: siteConfig.name,
          type: "website",
          images: [{ url: ogImage, width: 1200, height: 630, alt: detail.title }],
        }
      : undefined,
  };
}

const TREATMENT_COMPONENTS: Record<string, ComponentType> = {
  "corneal-treatments": TreatmentCorneal,
  "cornea-evaluation": TreatmentCorneaEval,
  "glaucoma-treatments": TreatmentGlaucomaTreatments,
  "cataract-surgery": TreatmentCataract,
  "optical-contact-lenses": TreatmentOptical,
  "glaucoma-evaluation": TreatmentGlaucomaEval,
};

export default async function TreatmentDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const detail = getTreatmentDetail(slug);
  if (!detail) notFound();
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Treatments", href: "/treatments/" },
    { label: detail.title, href: "/treatments/" + detail.slug + "/" },
  ];
  const Custom = TREATMENT_COMPONENTS[slug];
  if (Custom) {
    return (
      <>
        <JsonLd data={medicalWebPageJsonLd(slug)} />
        <JsonLd data={procedureJsonLd(detail.slug)} />
        <JsonLd data={breadcrumbJsonLd(crumbs)} />
        <Custom />
      </>
    );
  }

  return (
    <>
      <JsonLd data={procedureJsonLd(detail.slug)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "Home", href: "/" },
          { label: "Treatments", href: "/treatments/" },
          { label: detail.title, href: "/treatments/" + detail.slug + "/" },
        ])}
      />
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Treatments", href: "/treatments/" },
          { label: detail.title, href: "/treatments/" + detail.slug + "/" },
        ]}
        eyebrow="Treatments"
        title={detail.title}
        subtitle={detail.intro}
      />

      <ContentSection>
        <div className="mb-8">
          <MedicalReviewByline reviewedBy={detail.reviewedBy} reviewedOn={detail.reviewedOn} />
        </div>
        <div className="space-y-8">
          {detail.sections.map((s) => (
            <Card key={s.heading}>
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-3">
                {s.heading}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {s.body}
              </p>
            </Card>
          ))}
        </div>
      </ContentSection>

      <TreatmentDraftContent slug={detail.slug} />
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <RelatedArticles slugs={[...(EXTRA_ARTICLES[detail.slug] ?? []), ...supportSlugsForTreatment(detail.slug)]} />
        <RelatedAnswers path={"/treatments/" + detail.slug + "/"} />
        <TreatmentCtaBand />
      </div>
      <RelatedTreatments currentSlug={detail.slug} treatments={treatments} />
    </>
  );
}
