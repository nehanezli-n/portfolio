"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  FileText,
  Mail,
  PenLine,
  Search,
  Share2,
  TrendingUp,
} from "lucide-react";
import { SERVICES_SECTION, type ServiceCardItem } from "@/content/services";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const ICONS: Record<ServiceCardItem["iconName"], React.ComponentType<{ className?: string }>> = {
  TrendingUp,
  Code2,
  Share2,
  Search,
  PenLine,
  Mail,
  FileText,
};

function getCircularOffset(index: number, activeIndex: number, total: number) {
  let offset = index - activeIndex;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export function ServicesFanCarousel() {
  const items = SERVICES_SECTION.items;
  const total = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const activeItem = items[activeIndex];

  return (
    <section
      aria-labelledby="services-heading"
      className="overflow-hidden border-b border-hairline bg-ink py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal y={12}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">
                {SERVICES_SECTION.eyebrow}
              </p>
            </Reveal>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-bone sm:text-4xl lg:text-5xl">
              {SERVICES_SECTION.heading}
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-hairline px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-bone transition-colors hover:border-coral hover:text-coral md:self-auto"
          >
            View all services
            <ArrowUpRight className="h-4 w-4 text-coral" />
          </Link>
        </div>

        {/* Desktop interactive fan arc */}
        <div
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-roledescription="carousel"
          aria-label="Services fan carousel"
          className="mt-14 hidden focus:outline-none md:block"
        >
          <div className="relative mx-auto flex h-[410px] w-full max-w-4xl items-center justify-center">
            {items.map((service, index) => {
              const offset = getCircularOffset(index, activeIndex, total);
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 2;
              const isCenter = offset === 0;
              const Icon = ICONS[service.iconName];

              const x = offset * 210;
              const y = absOffset * absOffset * 18;
              const rotate = offset * 7;
              const scale = isCenter ? 1 : absOffset === 1 ? 0.88 : 0.76;
              const opacity = !isVisible ? 0 : isCenter ? 1 : absOffset === 1 ? 0.85 : 0.55;

              return (
                <motion.article
                  key={service.id}
                  data-cursor={isCenter ? "drag" : undefined}
                  drag={isCenter && !prefersReduced ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50) goNext();
                    else if (info.offset.x > 50) goPrev();
                  }}
                  onClick={() => {
                    if (!isCenter) setActiveIndex(index);
                  }}
                  initial={false}
                  animate={{
                    x,
                    y,
                    rotate,
                    scale,
                    opacity,
                    zIndex: 10 - absOffset,
                  }}
                  transition={
                    prefersReduced
                      ? { duration: 0.15 }
                      : { type: "spring", stiffness: 240, damping: 24 }
                  }
                  className={cn(
                    "absolute flex h-[340px] w-[300px] flex-col justify-between rounded-2xl border p-6 shadow-2xl",
                    isCenter
                      ? "bg-card-gradient border-coral-hover/60 shadow-[0_20px_60px_rgba(72,32,160,0.35)]"
                      : "cursor-pointer border-hairline bg-surface hover:border-lavender/40",
                    !isVisible && "pointer-events-none"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-ink text-coral">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs text-muted">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-semibold leading-snug text-bone">
                      {service.title}
                    </h3>
                    <p className="mt-3 line-clamp-4 text-xs leading-relaxed text-muted">
                      {service.brief}
                    </p>
                  </div>

                  <Link
                    href={service.href}
                    className={cn(
                      "inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold transition-colors",
                      isCenter
                        ? "text-coral hover:text-coral-hover"
                        : "text-bone/75"
                    )}
                  >
                    Learn more
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </motion.article>
              );
            })}
          </div>

          {/* Controls & active indicator */}
          <div className="mt-6 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous service"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-bone transition-colors hover:border-coral hover:text-coral"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <div className="min-w-[220px] text-center">
              <p className="text-lg font-semibold text-bone">{activeItem.title}</p>
              <p className="mt-0.5 text-xs text-muted">
                0{activeIndex + 1} / 0{total} — Drag or use arrow keys
              </p>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next service"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-bone transition-colors hover:border-coral hover:text-coral"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile simplified swipe carousel */}
        <div className="mt-10 md:hidden">
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4">
            {items.map((service, index) => {
              const Icon = ICONS[service.iconName];
              return (
                <article
                  key={service.id}
                  className="flex w-[82vw] max-w-[310px] shrink-0 snap-center flex-col justify-between rounded-2xl border border-hairline bg-surface p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-ink text-coral">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs text-muted">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-bone">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-muted">
                      {service.brief}
                    </p>
                  </div>

                  <Link
                    href={service.href}
                    className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-coral"
                  >
                    Learn more
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
