import Image from "next/image";
import { COVER_TOKENS } from "@/lib/cover/tokens";
import { splitCoverTitle } from "@/lib/cover/title";
import {
  CoverMotifSvg,
  inferMotif,
  type CoverMotifKey,
} from "@/lib/cover/motifs";

interface BlogCoverProps {
  title: string;
  category: string;
  number: string;
  coverTitle?: string;
  coverMotif?: CoverMotifKey;
  coverOverride?: string;
  slug: string;
}

export function BlogCover({
  title,
  category,
  number,
  coverTitle,
  coverMotif,
  coverOverride,
  slug,
}: BlogCoverProps) {
  if (coverOverride) {
    return (
      <div
        aria-hidden="true"
        className="relative aspect-[1200/630] w-full overflow-hidden rounded-2xl border bg-[#0A0810]"
        style={{ borderColor: COVER_TOKENS.border }}
      >
        <Image
          src={coverOverride}
          alt=""
          fill
          sizes="(max-width: 768px) 92vw, 720px"
          className="object-cover"
        />
      </div>
    );
  }

  const { lines, fontSizePx } = splitCoverTitle(title, coverTitle);
  const motif = inferMotif(category, title, coverMotif);
  // Scale font size proportionally from 1200px reference canvas using cqw
  const fontSizeCqw = ((fontSizePx / 1200) * 100).toFixed(2);

  return (
    <div
      aria-hidden="true"
      className="blog-cover group/cover relative aspect-[1200/630] w-full overflow-hidden rounded-2xl border select-none [container-type:inline-size]"
      style={{
        background: `linear-gradient(145deg, ${COVER_TOKENS.bg} 0%, ${COVER_TOKENS.bgGradientTo} 100%)`,
        borderColor: COVER_TOKENS.border,
      }}
    >
      {/* Top-right Electric Violet radial glow (brightens slightly on hover) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-85 transition-opacity duration-500 group-hover/cover:opacity-100 group-hover:opacity-100"
        style={{
          background: `radial-gradient(56% 62% at 78% 28%, rgba(143, 0, 255, 0.55) 0%, rgba(143, 0, 255, 0.18) 40%, rgba(10, 8, 16, 0) 70%), radial-gradient(48% 52% at 12% 88%, rgba(59, 10, 143, 0.35) 0%, rgba(10, 8, 16, 0) 68%)`,
        }}
      />

      {/* Subtle architectural grid lines */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${COVER_TOKENS.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${COVER_TOKENS.gridLine} 1px, transparent 1px)`,
          backgroundSize: "16.666% 25%",
        }}
      />

      {/* 4% Film grain overlay (site version only) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Right-side minimalist SVG motif zone (x 62-94%, y 24-76%) */}
      <div className="pointer-events-none absolute right-[6%] top-[24%] h-[52%] w-[30%]">
        <CoverMotifSvg
          motif={motif}
          gradientId={`motif-${slug}`}
          className="blog-cover-motif h-full w-full drop-shadow-[0_0_16px_rgba(143,0,255,0.45)]"
        />
      </div>

      {/* Content layout */}
      <div className="relative z-10 flex h-full flex-col justify-between p-[6%]">
        {/* Top row: Category pill + Number */}
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center rounded-full border px-[2.4%] py-[0.8%] text-[1.6cqw] font-semibold uppercase tracking-[0.18em]"
            style={{
              backgroundColor: COVER_TOKENS.pillBg,
              borderColor: COVER_TOKENS.pillBorder,
              color: COVER_TOKENS.softViolet,
            }}
          >
            {category}
          </span>
          <span
            className="font-mono text-[2.4cqw] font-bold"
            style={{ color: COVER_TOKENS.mutedBone }}
          >
            {number}
          </span>
        </div>

        {/* Bottom-left block: Title (max 58% width) + Footer */}
        <div className="flex flex-col gap-[2.2cqw]">
          <div className="max-w-[58%] font-display uppercase leading-[0.88] tracking-[-0.01em]">
            {lines.map((line, idx) => {
              const isLast = idx === lines.length - 1 && lines.length > 1;
              return (
                <span
                  key={`${line}-${idx}`}
                  className="block"
                  style={{
                    fontSize: `${fontSizeCqw}cqw`,
                    color: isLast
                      ? COVER_TOKENS.brightViolet
                      : COVER_TOKENS.bone,
                  }}
                >
                  {line}
                </span>
              );
            })}
          </div>

          <p
            className="text-[1.45cqw] font-semibold uppercase tracking-[0.2em]"
            style={{ color: COVER_TOKENS.mutedBone }}
          >
            NEHA NEZLI N · FIELD NOTES
          </p>
        </div>
      </div>
    </div>
  );
}
