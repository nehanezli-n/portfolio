"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { FAQ_SECTION, buildFaqJsonLd } from "@/content/faq";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_SECTION.items[0].id);
  const prefersReduced = useReducedMotion();
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const jsonLd = buildFaqJsonLd();

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = FAQ_SECTION.items.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      buttonRefs.current[(index + 1) % count]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      buttonRefs.current[(index - 1 + count) % count]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      buttonRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      buttonRefs.current[count - 1]?.focus();
    }
  };

  return (
    <section className="border-b border-hairline bg-ink py-20 sm:py-24 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Reveal y={12}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">
              {FAQ_SECTION.eyebrow}
            </p>
          </Reveal>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-bone sm:text-4xl lg:text-5xl">
            {FAQ_SECTION.heading}
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {FAQ_SECTION.items.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                className={cn(
                  "rounded-2xl border transition-colors duration-200",
                  isOpen
                    ? "border-coral/50 bg-surface"
                    : "border-hairline bg-surface-subtle hover:border-bone/25"
                )}
              >
                <button
                  ref={(el) => {
                    buttonRefs.current[idx] = el;
                  }}
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral sm:px-6 sm:py-5"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={cn(
                        "font-mono text-xs transition-colors",
                        isOpen ? "text-coral" : "text-muted"
                      )}
                    >
                      {item.number}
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
                        : "border-hairline text-muted"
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
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-hairline px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                        <p className="pl-8 text-sm leading-relaxed text-muted sm:text-base">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
