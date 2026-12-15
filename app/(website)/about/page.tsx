import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/content/site";
import {
  CERTIFICATIONS_SECTION,
  type CertificationItem,
} from "@/content/certifications";
import {
  fetchAboutCertifications,
  mapSanityCertifications,
} from "@/sanity/lib/queries";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";

export const metadata: Metadata = {
  title: "About — Best AI Digital Marketing Strategist in Malappuram",
  description:
    "About Neha Nezli N — Best Ai digital marketing strategist in Malappuram, working across performance marketing, web development and social media strategy.",
};

export default async function AboutPage() {
  const cmsAbout = await fetchAboutCertifications();
  const certItems: CertificationItem[] = cmsAbout
    ? mapSanityCertifications(cmsAbout.certificates)
    : CERTIFICATIONS_SECTION.items;

  return (
    <>
      <section className="border-b border-hairline bg-ink py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:order-1 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-coral">
              About
            </p>
            <h1 className="mt-3 font-display text-6xl uppercase leading-[0.95] tracking-tight text-bone sm:text-7xl lg:text-8xl">
              Who is Neha <span className="text-coral">Nezli?</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              I&apos;m Neha Nezli N, recognised as a Best Ai digital marketing
              strategist in Malappuram. I handle paid ads, website builds and
              social content myself so nothing gets lost between the ad someone
              clicks, the page they land on and the brand voice they remember.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Working hands-on across every channel means your budget,
              messaging and landing pages pull in the same direction from day
              one.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="/contact" variant="coral">
                Let&apos;s connect
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href={SITE.resumeUrl} external variant="outline">
                Resume
                <ArrowUpRight className="h-4 w-4 text-muted" />
              </MagneticButton>
            </div>
          </div>

          <div className="lg:order-2 lg:col-span-5">
            <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-hairline bg-ink">
              <Image
                src={SITE.shortAbout.aboutImageSrc}
                alt={SITE.shortAbout.aboutImageAlt}
                width={985}
                height={1024}
                sizes="(max-width: 1024px) 360px, 420px"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-ink py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl uppercase leading-[0.95] tracking-tight text-bone sm:text-5xl">
            How I <span className="text-coral">work</span>
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                title: "One connected system",
                body: "Ads, landing pages and social content are planned together so nothing leaks between a click and an enquiry.",
              },
              {
                title: "Hands-on research & testing",
                body: "I study your audience, write and test creative angles myself, and read the numbers directly so every decision is grounded in real data.",
              },
              {
                title: "Clear accountability",
                body: "Every campaign and build ties back to cost per lead, conversion rate or real enquiries, reported plainly without vanity numbers.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-hairline bg-surface p-6"
              >
                <h3 className="text-xl font-semibold text-bone">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CertificationsSection
        eyebrow={CERTIFICATIONS_SECTION.eyebrow}
        heading={CERTIFICATIONS_SECTION.heading}
        items={certItems}
      />

      <FinalCtaBand />
    </>
  );
}
