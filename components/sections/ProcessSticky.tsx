"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import { PROCESS_SECTION } from "@/content/process";
import { Reveal } from "@/components/ui/Reveal";

export function ProcessSticky() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      ref={containerRef}
      className="border-b border-hairline bg-ink py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky left column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal y={12}>
                <div className="inline-flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full bg-coral"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">
                    {PROCESS_SECTION.eyebrow}
                  </p>
                </div>
              </Reveal>

              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-bone sm:text-4xl lg:text-5xl">
                {PROCESS_SECTION.heading}
              </h2>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                Five clear stages from first audit to scaling what works, with
                no black-box retainers.
              </p>

              {/* Progress rail */}
              <div className="mt-10 hidden items-stretch gap-5 lg:flex">
                <div className="relative w-px bg-hairline">
                  <motion.div
                    style={
                      prefersReduced
                        ? { scaleY: 1, originY: 0 }
                        : { scaleY, originY: 0 }
                    }
                    className="absolute inset-0 bg-gradient-to-b from-coral via-coral to-coral/30"
                  />
                </div>
                <ol className="space-y-4 text-sm">
                  {PROCESS_SECTION.steps.map((step) => (
                    <li
                      key={step.number}
                      className="flex items-center gap-3 text-muted"
                    >
                      <span className="font-mono text-xs text-coral">
                        {step.number}
                      </span>
                      <span className="font-medium text-bone/85">
                        {step.title}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          {/* Right scrolling steps */}
          <div className="space-y-5 lg:col-span-7">
            {PROCESS_SECTION.steps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.04}>
                <article className="relative overflow-hidden rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-coral">
                      {step.number}
                    </span>
                    <span className="uppercase tracking-[0.18em] text-muted">
                      {step.phase}
                    </span>
                  </div>

                  <div className="mt-6 flex items-end justify-between gap-6">
                    <div className="max-w-lg">
                      <h3 className="text-xl font-semibold leading-snug text-bone sm:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                        {step.description}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="hidden select-none font-display text-7xl leading-none text-bone/[0.06] sm:block"
                    >
                      {step.number}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
