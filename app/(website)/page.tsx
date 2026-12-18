import { LanyardHero } from "@/components/sections/LanyardHero";
import { ShortAbout } from "@/components/sections/ShortAbout";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ServicesFanCarousel } from "@/components/sections/ServicesFanCarousel";
import { ProcessSticky } from "@/components/sections/ProcessSticky";
import { TestimonialsMarquee } from "@/components/sections/TestimonialsMarquee";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";
import { SITE, getActiveSocials } from "@/content/site";
import {
  CERTIFICATIONS_SECTION,
  type CertificationItem,
} from "@/content/certifications";
import {
  cleanStr,
  fetchHomeCertifications,
  mapSanityCertifications,
} from "@/sanity/lib/queries";

export default async function HomePage() {
  const cmsData = await fetchHomeCertifications();

  const nameLine1 = cleanStr(cmsData?.nameLine1) || "Neha";
  const nameLine2 = cleanStr(cmsData?.nameLine2) || "Nezli";
  const eyebrow =
    cleanStr(cmsData?.certificationsEyebrow) || CERTIFICATIONS_SECTION.eyebrow;
  const heading =
    cleanStr(cmsData?.certificationsHeading) || CERTIFICATIONS_SECTION.heading;

  const certItems: CertificationItem[] = cmsData
    ? mapSanityCertifications(cmsData.certifications)
    : CERTIFICATIONS_SECTION.items;

  const credentials = certItems
    .filter((c) => Boolean(c.name && c.issuer))
    .map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.name,
      recognizedBy: {
        "@type": "Organization",
        name: c.issuer,
      },
    }));

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    jobTitle: "Best AI digital marketing strategist",
    email: SITE.email,
    sameAs: getActiveSocials().map((s) => s.href),
    ...(credentials.length > 0 ? { hasCredential: credentials } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <LanyardHero nameLine1={nameLine1} nameLine2={nameLine2} />
      <ShortAbout />
      <CertificationsSection
        eyebrow={eyebrow}
        heading={heading}
        items={certItems}
      />
      <ServicesFanCarousel />
      <ProcessSticky />
      <TestimonialsMarquee />
      <FaqSection />
      <FinalCtaBand />
    </>
  );
}
