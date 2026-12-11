"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { RESULTS_SECTION } from "@/content/results";
import { Reveal } from "@/components/ui/Reveal";

function MiniSparkline({ points, id }: { points: readonly number[]; id: string }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const width = 160;
  const height = 48;

  const coords = points.map((val, idx) => {
    const x = (idx / (points.length - 1)) * width;
    const y = height - ((val - min) / range) * (height - 10) - 5;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const linePath = `M ${coords.join(" L ")}`;
  const areaPath = `${linePath} L ${width},${height} L 0,${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-12 w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#913FF0" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#4820A0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#spark-${id})`} />
      <path
        d={linePath}
        fill="none"
        stroke="#B58AEF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AnimatedMetricValue({ value }: { value: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();

  const match = value.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  const isNumeric = Boolean(match);
  const prefix = match?.[1] ?? "";
  const target = match ? parseFloat(match[2]) : 0;
  const suffix = match?.[3] ?? "";
  const decimals = match?.[2].includes(".") ? match[2].split(".")[1].length : 0;

  const [current, setCurrent] = useState(
    isNumeric && prefersReduced ? target : 0
  );

  useEffect(() => {
    if (!inView || !isNumeric || prefersReduced) return;

    const duration = 1000;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Number((eased * target).toFixed(decimals)));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, isNumeric, target, decimals, prefersReduced]);

  return (
    <p
      ref={ref}
      className="font-display text-5xl uppercase leading-[0.95] tracking-tight text-bone sm:text-6xl"
    >
      {isNumeric ? `${prefix}${current}${suffix}` : value}
    </p>
  );
}

export function ResultsBento() {
  return (
    <section className="border-b border-hairline bg-ink py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal y={12}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">
                {RESULTS_SECTION.eyebrow}
              </p>
            </Reveal>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-bone sm:text-4xl lg:text-5xl">
              {RESULTS_SECTION.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                {RESULTS_SECTION.subcopy}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Bento metric cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {RESULTS_SECTION.metrics.map((metric, idx) => (
            <Reveal key={metric.id} delay={idx * 0.08}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-surface p-6">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <AnimatedMetricValue value={metric.value} />
                    {metric.isIllustrative && (
                      <span className="rounded-full border border-hairline px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                        Illustrative
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-bone">
                    {metric.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {metric.context}
                  </p>
                </div>

                <div className="my-5">
                  <MiniSparkline points={metric.sparkline} id={metric.id} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4 text-xs">
                  <span className="text-muted">{metric.beforeLabel}</span>
                  <span className="font-semibold text-coral">
                    {metric.afterLabel}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Case study cards */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {RESULTS_SECTION.caseStudies.map((study, idx) => (
            <Reveal key={study.id} delay={0.15 + idx * 0.08}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-surface-subtle p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold uppercase tracking-wider text-coral">
                      {study.client}
                    </span>
                    <span className="text-muted">{study.channel}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold leading-snug text-bone">
                    {study.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {study.summary}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-hairline pt-4 text-xs">
                  <div>
                    <p className="uppercase tracking-wider text-muted">Before</p>
                    <p className="mt-1 font-semibold text-bone/80">
                      {study.beforeMetric}
                    </p>
                  </div>
                  <div>
                    <p className="uppercase tracking-wider text-coral">After</p>
                    <p className="mt-1 font-semibold text-bone">
                      {study.afterMetric}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-xs text-muted">
          {RESULTS_SECTION.illustrativeNote}
        </p>
      </div>
    </section>
  );
}
