"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { CertificationItem } from "@/content/certifications";
import { Reveal } from "@/components/ui/Reveal";

interface CertificationsSectionProps {
  eyebrow: string;
  heading: string;
  items: CertificationItem[];
}

export function CertificationsSection({
  eyebrow,
  heading,
  items,
}: CertificationsSectionProps) {
  const prefersReduced = useReducedMotion();

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="certifications-heading"
      className="border-b border-hairline bg-ink py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal y={12}>
          <div className="inline-flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-coral"
              aria-hidden="true"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">
              {eyebrow}
            </p>
          </div>
        </Reveal>

        <h2
          id="certifications-heading"
          className="mt-4 text-3xl font-bold leading-tight tracking-tight text-bone sm:text-4xl lg:text-5xl"
        >
          {heading}
        </h2>

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((item, idx) => {
            const hasMetaRow = Boolean(item.year || item.credentialUrl);

            return (
              <motion.li
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReduced ? 0 : idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-hairline bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-coral/60">
                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-bone p-2.5 transition-transform duration-200 group-hover:scale-[1.04]">
                      <Image
                        src={item.logoSrc}
                        alt={item.logoAlt}
                        width={36}
                        height={36}
                        loading="lazy"
                        className="h-9 w-9 object-contain"
                      />
                    </div>

                    <h3 className="mt-5 text-base font-bold text-bone">
                      {item.issuer}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-snug text-muted">
                      {item.name}
                    </p>
                  </div>

                  {hasMetaRow && (
                    <div className="mt-6 flex items-center justify-between gap-2 border-t border-hairline pt-4 text-xs">
                      <span className="text-muted">
                        {item.year ? item.year : ""}
                      </span>
                      {item.credentialUrl && (
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View credential for ${item.issuer} ${item.name}`}
                          className="inline-flex min-h-[32px] items-center gap-1 font-semibold text-coral transition-colors hover:text-coral-hover"
                        >
                          View credential
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
