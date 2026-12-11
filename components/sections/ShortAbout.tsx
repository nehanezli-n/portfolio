"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { SITE } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

function StatCounter({
  value,
  suffix,
  label,
}: {
  value: string;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();

  const numericTarget = Number(value);
  const isNumeric = !Number.isNaN(numericTarget) && value.trim() !== "";
  const [displayNumber, setDisplayNumber] = useState(
    isNumeric && prefersReduced ? numericTarget : 0
  );

  useEffect(() => {
    if (!inView || !isNumeric || prefersReduced) return;

    const duration = 1100;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNumber(Math.round(eased * numericTarget));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, isNumeric, numericTarget, prefersReduced]);

  return (
    <div ref={ref} className="border-t border-hairline pt-6">
      <p className="font-display text-5xl uppercase leading-[0.95] tracking-tight text-bone sm:text-6xl">
        {isNumeric ? displayNumber : value}
        <span className="text-coral">{suffix}</span>
      </p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  );
}

export function ShortAbout() {
  const { shortAbout } = SITE;
  const visibleStats =
    process.env.NODE_ENV === "production"
      ? shortAbout.stats.filter((stat) => !stat.value.includes("{{"))
      : shortAbout.stats;

  return (
    <section className="border-b border-hairline bg-ink py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal y={12}>
              <div className="inline-flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full bg-coral"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">
                  {shortAbout.eyebrow}
                </p>
              </div>
            </Reveal>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-bone sm:text-4xl lg:text-5xl">
              {shortAbout.heading}
            </h2>

            <Reveal delay={0.14}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {shortAbout.copy}
              </p>
            </Reveal>

            {visibleStats.length > 0 && (
              <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
                {visibleStats.map((stat) => (
                  <StatCounter
                    key={stat.id}
                    value={stat.value}
                    suffix={stat.suffix}
                    label={stat.label}
                  />
                ))}
              </div>
            )}

            <Reveal delay={0.2}>
              <div className="mt-10">
                <Link
                  href={shortAbout.ctaHref}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-bone underline decoration-coral/60 underline-offset-8 transition-colors hover:text-coral"
                >
                  {shortAbout.ctaLabel}
                  <ArrowUpRight className="h-4 w-4 text-coral" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.16}>
              <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-hairline bg-ink">
                <Image
                  src={shortAbout.aboutImageSrc}
                  alt={shortAbout.aboutImageAlt}
                  width={985}
                  height={1024}
                  sizes="(max-width: 1024px) 92vw, 440px"
                  className="h-auto w-full object-contain"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
