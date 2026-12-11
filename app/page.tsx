import { LanyardHero } from "@/components/sections/LanyardHero";
import { ShortAbout } from "@/components/sections/ShortAbout";
import { ServicesFanCarousel } from "@/components/sections/ServicesFanCarousel";
import { ResultsBento } from "@/components/sections/ResultsBento";
import { ProcessSticky } from "@/components/sections/ProcessSticky";
import { TestimonialsMarquee } from "@/components/sections/TestimonialsMarquee";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";
import { SITE, getActiveSocials } from "@/content/site";

export default function HomePage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    jobTitle: "Best AI digital marketing strategist",
    email: SITE.email,
    sameAs: getActiveSocials().map((s) => s.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <LanyardHero />
      <ShortAbout />
      <ServicesFanCarousel />
      <ResultsBento />
      <ProcessSticky />
      <TestimonialsMarquee />
      <FaqSection />
      <FinalCtaBand />
    </>
  );
}
