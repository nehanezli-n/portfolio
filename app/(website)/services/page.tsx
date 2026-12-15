import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES_SECTION } from "@/content/services";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";

export const metadata: Metadata = {
  title: "Services — Best Digital Marketing Services in Malappuram",
  description:
    "Looking for the best digital marketing services in Malappuram? Performance marketing, web development, social media marketing, SEO, copywriting, email and content marketing by Neha Nezli N.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-hairline bg-ink py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-coral">
            Services
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-6xl uppercase leading-[0.95] tracking-tight text-bone sm:text-7xl lg:text-8xl">
            What I can do for your <span className="text-coral">brand.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Whether you need one focused service or the best digital marketing
            services in Malappuram working together, you can hire me for paid
            ads, website builds, social content or content marketing under one
            roof.
          </p>
        </div>
      </section>

      <section className="border-b border-hairline bg-ink py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">
          {SERVICES_SECTION.items.map((service, idx) => (
            <article
              key={service.id}
              id={service.slug}
              className="scroll-mt-24 rounded-2xl border border-hairline bg-surface p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <span className="font-mono text-xs text-coral">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-2 font-display text-4xl uppercase leading-[0.95] tracking-tight text-bone sm:text-5xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {service.brief}
                  </p>

                  {service.hasDedicatedPage ? (
                    <Link
                      href={service.href}
                      className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-bone transition-colors hover:bg-coral-hover"
                    >
                      Explore {service.title}
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <Link
                      href="/contact"
                      className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-coral hover:text-coral-hover"
                    >
                      Enquire about {service.title}
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>

                <div className="border-t border-hairline pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    Key deliverables
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-bone/90">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral"
                          aria-hidden="true"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-xs text-muted">
                    <span className="font-semibold text-bone">Best for:</span>{" "}
                    {service.idealFor}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
