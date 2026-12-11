"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/content/site";
import { MagneticButton } from "@/components/ui/MagneticButton";

function AnimatedWord({
  text,
  className,
  startIndex = 0,
}: {
  text: string;
  className?: string;
  startIndex?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <span className={className}>
      {text.split("").map((char, idx) => {
        const displayChar = char === " " ? "\u00A0" : char;
        if (prefersReduced) {
          return <span key={`${char}-${idx}`}>{displayChar}</span>;
        }
        return (
          <span
            key={`${char}-${idx}`}
            className="inline-block overflow-hidden align-bottom"
          >
            <motion.span
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.8,
                delay: (startIndex + idx) * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {displayChar}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

export function LanyardHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameContainerRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const [nameFontSize, setNameFontSize] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  useEffect(() => {
    const container = nameContainerRef.current;
    const h1 = h1Ref.current;
    if (!container || !h1) return;

    let rafId = 0;

    const fit = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const availableWidth = container.clientWidth;
        if (availableWidth <= 0) return;

        const probeSize = 100;
        h1.style.fontSize = `${probeSize}px`;
        const measuredWidth = h1.getBoundingClientRect().width;
        if (measuredWidth <= 0) return;

        const nextSize = Math.floor(
          (availableWidth / measuredWidth) * probeSize * 0.935
        );
        h1.style.fontSize = `${nextSize}px`;
        setNameFontSize(nextSize);
      });
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(container);

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(fit).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-hairline bg-ink"
    >
      {/* Layer 0: Coral radial glow centred behind head & shoulders + faded below 55% H */}
      <div
        className="bg-hero-glow pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Desktop & Tablet (md+): 100svh flex column; Mobile (<768px): stacked */}
      <div className="relative mx-auto flex min-h-[100svh] w-full flex-col px-[clamp(20px,4vw,64px)] pt-20 pb-5 md:pt-0 md:pb-7">
        {/* Layer 1 (Desktop/Tablet): Centred portrait, bottom-cropped, behind name */}
        <div className="pointer-events-none hidden md:absolute md:inset-x-0 md:bottom-0 md:z-10 md:flex md:justify-center">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={prefersReduced ? undefined : { y: portraitParallaxY }}
            className="relative h-[86svh] max-h-[960px] min-h-[480px] aspect-[391/671]"
          >
            <Image
              src={SITE.hero.portraitSrc}
              alt={SITE.hero.portraitAlt}
              fill
              priority
              quality={90}
              fetchPriority="high"
              sizes="(max-width: 1024px) 520px, 640px"
              className="object-contain object-bottom drop-shadow-[0_0_28px_rgba(112,41,217,0.4)]"
            />
          </motion.div>
        </div>

        {/* Mobile Portrait (<768px): Centred at ~80% width in the middle */}
        <div className="relative z-10 order-2 mx-auto my-4 w-[80vw] max-w-[340px] md:hidden">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[391/671] w-full"
          >
            <Image
              src={SITE.hero.portraitSrc}
              alt={SITE.hero.portraitAlt}
              fill
              priority
              quality={90}
              fetchPriority="high"
              sizes="80vw"
              className="object-contain object-bottom drop-shadow-[0_0_28px_rgba(112,41,217,0.4)]"
            />
          </motion.div>
        </div>

        {/* DOM Order 1: h1 Name (visually bottom on both mobile and desktop) */}
        <div
          ref={nameContainerRef}
          className="relative z-20 order-4 flex w-full justify-center overflow-hidden text-center [container-type:inline-size]"
        >
          <h1
            ref={h1Ref}
            style={{
              fontSize: nameFontSize ? `${nameFontSize}px` : "21cqw",
              fontSynthesis: "none",
            }}
            className="inline-block w-max origin-bottom whitespace-nowrap font-display uppercase leading-[0.84] tracking-[-0.015em]"
          >
            <AnimatedWord
              text="NEHA"
              className="block text-bone md:inline"
              startIndex={0}
            />
            <span className="hidden md:inline">&nbsp;</span>
            <AnimatedWord
              text="NEZLI N"
              className="block text-coral md:inline"
              startIndex={5}
            />
          </h1>
        </div>

        {/* DOM Order 2: Supporting Paragraph (visually top-right at ~29% H on desktop; right-aligned max 64% on mobile) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 order-1 ml-auto w-[64%] text-right md:mt-[29svh] md:w-[340px] lg:w-[440px]"
        >
          <p className="text-[15px] leading-[1.25] text-bone/90 md:text-[clamp(18px,1.55vw,22px)] md:leading-[1.25]">
            {SITE.hero.supporting}
          </p>
        </motion.div>

        {/* DOM Order 3: Buttons (visually above name with 28px gap on desktop; left-aligned above name on mobile) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 order-3 mt-auto mb-4 flex flex-wrap items-center gap-3 md:mb-7"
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
      </div>

      {/* Infinite slow marquee of services */}
      <div className="relative z-20 border-t border-hairline bg-surface/80 py-4 backdrop-blur-xs">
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
