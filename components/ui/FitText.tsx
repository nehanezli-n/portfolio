"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface FitTextProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "p" | "div";
  className?: string;
  fallbackCqw?: number;
}

export function FitText({
  children,
  as: Tag = "h1",
  className,
  fallbackCqw = 22,
}: FitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLElement>(null);
  const [fontSize, setFontSize] = useState<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const text = textRef.current;
    if (!container || !text) return;

    let rafId = 0;

    const fit = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const availableWidth = container.clientWidth;
        if (availableWidth <= 0) return;

        const probeSize = 100;
        text.style.fontSize = `${probeSize}px`;
        const measuredWidth = text.getBoundingClientRect().width;
        if (measuredWidth <= 0) return;

        const nextSize = Math.floor((availableWidth / measuredWidth) * probeSize * 0.992);
        text.style.fontSize = `${nextSize}px`;
        setFontSize(nextSize);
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
  }, [children]);

  return (
    <div ref={containerRef} className="w-full overflow-hidden [container-type:inline-size]">
      <Tag
        ref={textRef as React.RefObject<HTMLHeadingElement>}
        style={{
          fontSize: fontSize ? `${fontSize}px` : `${fallbackCqw}cqw`,
          fontSynthesis: "none",
        }}
        className={cn(
          "inline-block w-max whitespace-nowrap font-display uppercase leading-[0.82] tracking-[-0.015em]",
          className
        )}
      >
        {children}
      </Tag>
    </div>
  );
}
