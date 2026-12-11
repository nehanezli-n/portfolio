"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import type { ServiceFaqItem } from "@/content/service-details";
import { cn } from "@/lib/utils";

export function ServiceFaqAccordion({ items }: { items: ServiceFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <div className="mt-10 space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const number = String(idx + 1).padStart(2, "0");

        return (
          <div
            key={item.question}
            className={cn(
              "rounded-2xl border transition-colors duration-200",
              isOpen
                ? "border-coral/50 bg-surface"
                : "border-hairline bg-surface-subtle hover:border-bone/25"
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral sm:px-6 sm:py-5"
            >
              <div className="flex items-baseline gap-4">
                <span
                  className={cn(
                    "font-mono text-xs transition-colors",
                    isOpen ? "text-coral" : "text-muted"
                  )}
                >
                  {number}
                </span>
                <span className="text-base font-semibold text-bone sm:text-lg">
                  {item.question}
                </span>
              </div>

              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors",
                  isOpen
                    ? "border-coral bg-coral/15 text-coral"
                    : "border-hairline text-bone/75"
                )}
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={
                    prefersReduced
                      ? { opacity: 1 }
                      : { height: "auto", opacity: 1 }
                  }
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-hairline/70 px-5 pb-5 pt-4 text-sm leading-relaxed text-muted sm:px-6 sm:pl-16 sm:text-base">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
