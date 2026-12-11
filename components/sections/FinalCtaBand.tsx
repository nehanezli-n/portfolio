import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/content/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCtaBand() {
  return (
    <section className="bg-ink py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="bg-cta-gradient flex flex-col items-center rounded-2xl border border-hairline px-6 py-10 text-center sm:px-10 sm:py-12">
          <Reveal y={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-coral">
              {SITE.finalCta.eyebrow}
            </p>
          </Reveal>

          <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl uppercase leading-[0.95] tracking-tight text-bone sm:text-5xl lg:text-6xl">
            {SITE.finalCta.heading}
          </h2>

          <p className="mx-auto mt-4 max-w-[540px] text-base leading-relaxed text-bone/80 sm:text-lg">
            {SITE.finalCta.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href={SITE.finalCta.primaryHref} variant="coral">
              {SITE.finalCta.primaryLabel}
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href={SITE.resumeUrl} external variant="outline">
              {SITE.finalCta.secondaryLabel}
              <ArrowUpRight className="h-4 w-4 text-muted" />
            </MagneticButton>
          </div>

          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm text-muted underline decoration-hairline underline-offset-4 transition-colors hover:text-coral hover:decoration-coral"
          >
            {SITE.finalCta.whatsappLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
