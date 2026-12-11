import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { ServiceCardItem } from "@/content/services";
import { SERVICE_DETAILS } from "@/content/service-details";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";
import { ServiceFaqAccordion } from "@/components/sections/ServiceFaqAccordion";

export function ServiceDetailTemplate({
  service,
}: {
  service: ServiceCardItem;
}) {
  const detail = SERVICE_DETAILS[service.slug];

  const faqJsonLd = detail
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: detail.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }
    : null;

  return (
    <>
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <section className="border-b border-hairline bg-ink py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:text-coral"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All services
          </Link>

          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-coral">
            {detail ? detail.keywordLead : "Service"}
          </p>
          <h1 className="mt-3 font-display text-6xl uppercase leading-[0.95] tracking-tight text-bone sm:text-7xl lg:text-8xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {service.brief}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <MagneticButton href="/contact" variant="coral">
              Discuss a project
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-ink py-16 sm:py-24">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
          <div className="md:col-span-7">
            <h2 className="font-display text-4xl uppercase leading-[0.95] tracking-tight text-bone sm:text-5xl">
              What&apos;s <span className="text-coral">included</span>
            </h2>
            <ul className="mt-6 space-y-4">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-hairline bg-surface p-4 text-sm leading-relaxed text-bone/90 sm:text-base"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-coral/15 text-coral">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-2xl border border-hairline bg-surface-subtle p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">
                Best fit for
              </p>
              <p className="mt-4 text-base leading-relaxed text-bone/90">
                {service.idealFor}
              </p>
              <div className="mt-8 border-t border-hairline pt-6">
                <p className="text-xs text-muted">
                  Every project starts with a short call and a focused look at
                  what you have now, with no generic retainers.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-coral hover:text-coral-hover"
                >
                  Book a quick intro
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {detail && (
        <>
          {/* How I Work */}
          <section className="border-b border-hairline bg-ink py-16 sm:py-24">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">
                Process
              </p>
              <h2 className="mt-3 font-display text-4xl uppercase leading-[0.95] tracking-tight text-bone sm:text-5xl">
                How I <span className="text-coral">Work</span>
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {detail.howIWork.map((step) => (
                  <article
                    key={step.step}
                    className="rounded-2xl border border-hairline bg-surface p-6"
                  >
                    <span className="font-mono text-xs font-semibold text-coral">
                      {step.step}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold text-bone">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Why You Should Choose Me */}
          <section className="border-b border-hairline bg-ink py-16 sm:py-24">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">
                Why choose me
              </p>
              <h2 className="mt-3 max-w-3xl font-display text-4xl uppercase leading-[0.95] tracking-tight text-bone sm:text-5xl">
                {detail.whyHeading}
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {detail.whyChooseMe.map((reason) => (
                  <article
                    key={reason.title}
                    className="rounded-2xl border border-hairline bg-surface-subtle p-6"
                  >
                    <h3 className="text-lg font-semibold text-bone">
                      {reason.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {reason.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ (10+ questions) */}
          <section className="border-b border-hairline bg-ink py-16 sm:py-24">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">
                FAQ
              </p>
              <h2 className="mt-3 font-display text-4xl uppercase leading-[0.95] tracking-tight text-bone sm:text-5xl">
                Common <span className="text-coral">Questions</span>
              </h2>

              <ServiceFaqAccordion items={detail.faqs} />
            </div>
          </section>
        </>
      )}

      <FinalCtaBand />
    </>
  );
}
