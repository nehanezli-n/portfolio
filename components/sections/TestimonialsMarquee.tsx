"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  TESTIMONIALS_SECTION,
  type TestimonialItem,
} from "@/content/testimonials";

const ALL_TESTIMONIALS: TestimonialItem[] = [
  ...TESTIMONIALS_SECTION.rowOne,
  ...TESTIMONIALS_SECTION.rowTwo,
];

const VISIBLE_STACK = 4;

export function TestimonialsMarquee() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState<1 | -1>(1);
  const prefersReduced = useReducedMotion();

  const total = ALL_TESTIMONIALS.length;

  const goNext = () => {
    setExitDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const goPrev = () => {
    setExitDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x > 85 || info.velocity.x > 420) {
      setExitDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    } else if (info.offset.x < -85 || info.velocity.x < -420) {
      setExitDirection(-1);
      setActiveIndex((prev) => (prev + 1) % total);
    }
  };

  const stack = Array.from(
    { length: Math.min(VISIBLE_STACK, total) },
    (_, offset) => {
      const itemIndex = (activeIndex + offset) % total;
      return {
        offset,
        item: ALL_TESTIMONIALS[itemIndex],
      };
    }
  ).reverse();

  return (
    <section className="overflow-hidden border-b border-hairline bg-ink py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">
          {TESTIMONIALS_SECTION.eyebrow}
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl font-display text-5xl uppercase leading-[0.95] tracking-tight text-bone sm:text-6xl">
          {TESTIMONIALS_SECTION.heading}
        </h2>

        {/* Centred CardFall interactive physics deck */}
        <div
          data-cursor="drag"
          className="relative mx-auto mt-12 h-[340px] w-full max-w-[480px] select-none text-left sm:h-[320px]"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {stack.map(({ item, offset }) => {
              const isFront = offset === 0;
              const scale = 1 - offset * 0.045;
              const translateY = offset * 16;
              const rotate =
                offset === 0 ? 0 : offset % 2 === 1 ? 2.2 : -2.2;
              const opacity = 1 - offset * 0.16;

              return (
                <motion.article
                  key={item.id}
                  style={{
                    zIndex: VISIBLE_STACK - offset,
                    originX: 0.5,
                    originY: 0.8,
                  }}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : {
                          scale: 0.9,
                          y: 44,
                          opacity: 0,
                        }
                  }
                  animate={{
                    scale,
                    y: translateY,
                    rotate,
                    opacity,
                  }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          x: exitDirection * 340,
                          y: 40,
                          rotate: exitDirection * 14,
                          opacity: 0,
                          transition: { duration: 0.28, ease: "easeIn" },
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 22,
                  }}
                  drag={isFront && !prefersReduced ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.85}
                  onDragEnd={isFront ? handleDragEnd : undefined}
                  whileDrag={{ scale: 1.02, cursor: "grabbing" }}
                  onClick={isFront ? goNext : undefined}
                  className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-6 shadow-2xl sm:p-8 ${
                    isFront
                      ? "cursor-grab border-coral/45 bg-card-gradient"
                      : "pointer-events-none border-hairline bg-surface"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-full border border-coral/35 bg-coral/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-coral">
                        {item.collaboration}
                      </span>
                      {isFront && (
                        <span className="text-[11px] uppercase tracking-wider text-muted">
                          Drag or click
                        </span>
                      )}
                    </div>

                    <p className="mt-5 text-base leading-relaxed text-bone/95 sm:text-lg">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-hairline pt-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-coral/40 bg-ink font-mono text-xs font-semibold text-coral">
                      {item.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-bone">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted">{item.role}</p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Centred controls */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-bone transition-colors hover:border-coral hover:text-coral"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[64px] font-mono text-xs text-muted">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-bone transition-colors hover:border-coral hover:text-coral"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
