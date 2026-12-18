"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/content/site";
import { HERO_CONFIG } from "@/lib/hero.config";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface LanyardHeroProps {
  nameLine1?: string;
  nameLine2?: string;
}

interface LayoutMetrics {
  fontSize: number;
  gap: number;
  shiftX: number;
}

function AnimatedLetters({
  word,
  className,
  startIndex,
  prefersReduced,
}: {
  word: string;
  className: string;
  startIndex: number;
  prefersReduced: boolean | null;
}) {
  return (
    <span className={className} aria-hidden="true">
      {word.split("").map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          data-letter={char}
          className="inline-block overflow-hidden align-bottom"
        >
          {prefersReduced ? (
            <span className="inline-block">{char}</span>
          ) : (
            <motion.span
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 0.8,
                delay: (startIndex + idx) * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          )}
        </span>
      ))}
    </span>
  );
}

export function LanyardHero({
  nameLine1 = "Neha",
  nameLine2 = "Nezli",
}: LanyardHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const nameContainerRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const prefersReduced = useReducedMotion();
  const [metrics, setMetrics] = useState<LayoutMetrics | null>(null);

  const w1 = nameLine1.toUpperCase();
  const w2 = nameLine2.toUpperCase();

  useEffect(() => {
    const hero = sectionRef.current;
    const portrait = portraitRef.current;
    const container = nameContainerRef.current;
    if (!hero || !portrait || !container) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    let rafId = 0;

    const compute = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (window.innerWidth < 768) {
          setMetrics(null);
          return;
        }

        const heroRect = hero.getBoundingClientRect();
        const portraitRect = portrait.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        if (heroRect.height <= 0 || portraitRect.width <= 0) return;

        const lastCharW1 = w1.slice(-1);
        const firstCharW2 = w2.slice(0, 1);

        const torsoWidth = portraitRect.width * HERO_CONFIG.torsoWidthFraction;

        // Size the name so NEHA + gap + NEZLI spans the full container width cleanly
        let fontSize = Math.round(
          (HERO_CONFIG.targetCapHeightFraction * heroRect.height) /
            HERO_CONFIG.capHeightRatio
        );

        const measureAt = (size: number) => {
          if (!ctx) {
            return {
              w1Width: size * 0.42 * w1.length,
              w2Width: size * 0.42 * w2.length,
              aWidth: size * 0.42,
              nWidth: size * 0.42,
            };
          }
          const h1Font = h1Ref.current
            ? getComputedStyle(h1Ref.current).fontFamily
            : '"League Gothic", sans-serif';
          ctx.font = `400 ${size}px ${h1Font}`;
          return {
            w1Width: ctx.measureText(w1).width,
            w2Width: ctx.measureText(w2).width,
            aWidth: ctx.measureText(lastCharW1).width,
            nWidth: ctx.measureText(firstCharW2).width,
          };
        };

        let m = measureAt(fontSize);
        let gap = Math.max(
          0,
          torsoWidth -
            HERO_CONFIG.hiddenFraction * m.aWidth -
            HERO_CONFIG.hiddenFraction * m.nWidth
        );

        // Scale fontSize to fill ~96% of the container width (matching Reference 2)
        const targetWidth = containerRect.width * HERO_CONFIG.maxWidthFraction;
        const currentTotal = m.w1Width + gap + m.w2Width;
        if (currentTotal > 0) {
          const scale = targetWidth / currentTotal;
          fontSize = Math.floor(fontSize * scale);
          m = measureAt(fontSize);
          gap = Math.max(
            0,
            torsoWidth -
              HERO_CONFIG.hiddenFraction * m.aWidth -
              HERO_CONFIG.hiddenFraction * m.nWidth
          );
        }

        const torsoCenterX =
          portraitRect.left +
          portraitRect.width * HERO_CONFIG.torsoCenterFraction;
        const containerCenterX = containerRect.left + containerRect.width / 2;
        const blockHalf = (m.w1Width + gap + m.w2Width) / 2;
        const gapCenterOffsetInBlock = m.w1Width + gap / 2 - blockHalf;
        const shiftX = Math.round(
          torsoCenterX - containerCenterX - gapCenterOffsetInBlock
        );

        setMetrics({ fontSize, gap: Math.round(gap), shiftX });
      });
    };

    compute();
    const observer = new ResizeObserver(compute);
    observer.observe(hero);
    observer.observe(portrait);
    observer.observe(container);

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(compute).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [w1, w2]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-hairline bg-ink"
    >
      {/* Layer 0: Radial glow centred behind portrait */}
      <div
        className="bg-hero-glow pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[100svh] w-full flex-col justify-end px-[clamp(20px,4vw,64px)] pt-24 pb-8 md:pt-28 md:pb-12">
        {/* Layer 2 (Desktop/Tablet): Centred portrait (~68svh) overlapping the name */}
        <div className="pointer-events-none hidden md:absolute md:inset-x-0 md:bottom-0 md:z-20 md:flex md:justify-center">
          <motion.div
            ref={portraitRef}
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none relative h-[68svh] max-h-[680px] min-h-[380px] aspect-[391/671]"
          >
            <Image
              src={SITE.hero.portraitSrc}
              alt={SITE.hero.portraitAlt}
              fill
              priority
              quality={90}
              fetchPriority="high"
              sizes="(max-width: 1024px) 420px, 500px"
              className="pointer-events-none object-contain object-bottom drop-shadow-[0_0_20px_rgba(112,41,217,0.25)]"
            />
          </motion.div>
        </div>

        {/* Mobile Portrait (<768px): Centred above name */}
        <div className="pointer-events-none relative z-20 order-2 mx-auto my-4 w-[76vw] max-w-[320px] md:hidden">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none relative aspect-[391/671] w-full"
          >
            <Image
              src={SITE.hero.portraitSrc}
              alt={SITE.hero.portraitAlt}
              fill
              priority
              quality={90}
              fetchPriority="high"
              sizes="76vw"
              className="pointer-events-none object-contain object-bottom drop-shadow-[0_0_20px_rgba(112,41,217,0.25)]"
            />
          </motion.div>
        </div>

        {/* Top Row on Desktop: Buttons directly above NEHA (left) + Supporting Paragraph directly above NEZLI (right) */}
        <div className="relative z-30 order-1 mb-5 flex flex-col gap-6 md:order-1 md:mb-6 md:flex-row md:items-end md:justify-between">
          {/* Left: Buttons aligned to left edge of NEHA */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 flex flex-wrap items-center gap-3 md:order-1"
          >
            <MagneticButton href="/contact" variant="coral">
              Let&apos;s connect
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href={SITE.resumeUrl} external variant="outline">
              Resume
              <ArrowUpRight className="h-4 w-4 text-muted" />
            </MagneticButton>
          </motion.div>

          {/* Right: Supporting Paragraph aligned to right edge of NEZLI */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 ml-auto w-[72%] text-right md:order-2 md:w-[340px] lg:w-[390px]"
          >
            <p className="text-[15px] leading-[1.3] text-bone/90 md:text-center md:text-[clamp(16px,1.25vw,19px)] md:leading-[1.35]">
              {SITE.hero.supporting}
            </p>
          </motion.div>
        </div>

        {/* Bottom Row: NEHA (left) and NEZLI (right) on the exact same baseline, behind portrait on md+ */}
        <div
          ref={nameContainerRef}
          className="relative z-30 order-3 flex w-full justify-center md:z-10 md:order-2"
        >
          <h1
            ref={h1Ref}
            aria-label={`${nameLine1} ${nameLine2}`}
            style={{
              fontSize: metrics
                ? `${metrics.fontSize}px`
                : "clamp(84px, 34svh, 300px)",
              fontSynthesis: "none",
              transform: metrics ? `translateX(${metrics.shiftX}px)` : undefined,
            }}
            className="flex flex-col items-center whitespace-nowrap font-display uppercase leading-[0.82] tracking-[-0.015em] md:flex-row md:items-baseline"
          >
            <AnimatedLetters
              word={w1}
              className="block text-bone"
              startIndex={0}
              prefersReduced={prefersReduced}
            />
            <span
              aria-hidden="true"
              className="hidden shrink-0 md:inline-block"
              style={{ width: metrics ? `${metrics.gap}px` : "0.5em" }}
            />
            <AnimatedLetters
              word={w2}
              className="block text-coral"
              startIndex={w1.length}
              prefersReduced={prefersReduced}
            />
          </h1>
        </div>
      </div>

      {/* Infinite slow marquee of services */}
      <div className="relative z-30 border-t border-hairline bg-surface/80 py-4 backdrop-blur-xs">
        <div className="mask-fade-x pause-on-hover overflow-hidden">
          <div className="animate-marquee flex w-max items-center gap-8 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-4 motion-reduce:px-4">
            {[...SITE.marqueeServices, ...SITE.marqueeServices].map(
              (service, idx) => (
                <div
                  key={`${service}-${idx}`}
                  className="flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-bone/85 sm:text-sm"
                >
                  <span>{service}</span>
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-coral"
                    aria-hidden="true"
                  />
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
