"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SplitHeadlineProps {
  text: string;
  accentWord?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
}

export function SplitHeadline({
  text,
  accentWord,
  as: Tag = "h2",
  className,
  delay = 0,
}: SplitHeadlineProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  if (prefersReduced) {
    return (
      <Tag className={cn("font-display uppercase leading-[0.95] tracking-tight", className)}>
        {words.map((word, idx) => {
          const isAccent =
            accentWord &&
            word.toLowerCase().replace(/[^a-z0-9]/g, "") ===
              accentWord.toLowerCase().replace(/[^a-z0-9]/g, "");
          return (
            <span key={`${word}-${idx}`}>
              {isAccent ? (
                <span className="text-coral">{word}</span>
              ) : (
                word
              )}
              {idx < words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag className={cn("font-display uppercase leading-[0.95] tracking-tight", className)}>
      {words.map((word, idx) => {
        const isAccent =
          accentWord &&
          word.toLowerCase().replace(/[^a-z0-9]/g, "") ===
            accentWord.toLowerCase().replace(/[^a-z0-9]/g, "");
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom"
          >
            <motion.span
              initial={{ opacity: 0, y: "100%" }}
              whileInView={{ opacity: 1, y: "0%" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: delay + idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {isAccent ? (
                <span className="text-coral">{word}</span>
              ) : (
                word
              )}
            </motion.span>
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        );
      })}
    </Tag>
  );
}
