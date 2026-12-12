import type { Metadata } from "next";
import { CareDiscovery } from "@/components/sections/CareDiscovery";
import { CarePanel, careItems } from "@/components/sections/CarePanels";
import { Hero } from "@/components/sections/Hero";
import { InsideYourEye } from "@/components/sections/InsideYourEye";
import { FirstVisit } from "@/components/sections/FirstVisit";
import { TrustPillars } from "@/components/sections/TrustPillars";
import { PristineDevice } from "@/components/sections/PristineDevice";
import { DoctorsStory } from "@/components/sections/DoctorsStory";
import { HealthInsights } from "@/components/sections/HealthInsights";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { LocationBlock } from "@/components/sections/LocationBlock";
import { InsideMungale } from "@/components/sections/InsideMungale";
import { TeamBand } from "@/components/sections/TeamBand";
import { siteConfig } from "@/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { websiteJsonLd } from "@/content/seo";

export const metadata: Metadata = {
  // Absolute title — the "%s | Mungale Eye Hospital" template would
  // double-append the site name on the homepage.
  title: {
    absolute:
      "Mungale Eye Hospital Vadodara: Cornea, Glaucoma Specialists",
  },
  description:
    "Eye hospital on Kothi Road, Vadodara. Cornea specialist Dr. Meeta Mungale and glaucoma specialist Dr. Sachin Mungale. Cataract, dry eye and lens care.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Mungale Eye Hospital Vadodara: Cornea, Glaucoma Specialists",
    description:
      "Cataract, cornea, glaucoma and optical care by specialist ophthalmologists in Kothi, Vadodara.",
    url: siteConfig.url,
    type: "website",
    images: [
      {
        url: "/images/mungale/og-default.jpg",
        width: 1200,
        height: 630,
        alt: siteConfig.name + " — eye hospital in Kothi, Vadodara",
      },
    ],
  },
};

// Home page order: dark hero → photo band → light (symptoms) → dark
// (why) → light (new equipment) → dark rounded panel (inside your eye) →
// light (first visit) → doctors → team photo → insights → Instagram →
// visit → red CTA → dark footer.
export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <div className="scroll-progress" aria-hidden="true" />
      <Hero />
      <InsideMungale />
      <CareDiscovery
        panels={careItems.map((item, i) => (
          <CarePanel key={item.index} concernIndex={i} />
        ))}
      />
      <TrustPillars />
      <PristineDevice />
      <InsideYourEye />
      <FirstVisit />
      <DoctorsStory />
      <TeamBand />
      {/* NMC-02: patient testimonials removed — review promotion is not
          permitted under NMC advertising guidelines. */}
      <HealthInsights />
      <InstagramSection />
      <LocationBlock />
    </>
  );
}
