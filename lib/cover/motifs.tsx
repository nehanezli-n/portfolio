import React from "react";
import { COVER_TOKENS } from "./tokens";

export type CoverMotifKey =
  | "ai-nodes"
  | "growth-chart"
  | "speed-gauge"
  | "search-rank"
  | "map-pin"
  | "social-phone"
  | "copy-lines"
  | "email"
  | "browser"
  | "tracking-target"
  | "cost-down"
  | "compare-venn"
  | "ab-test"
  | "arcs";

export const COVER_MOTIF_KEYS: CoverMotifKey[] = [
  "ai-nodes",
  "growth-chart",
  "speed-gauge",
  "search-rank",
  "map-pin",
  "social-phone",
  "copy-lines",
  "email",
  "browser",
  "tracking-target",
  "cost-down",
  "compare-venn",
  "ab-test",
  "arcs",
];

export function inferMotif(
  category: string,
  title: string,
  explicitMotif?: string
): CoverMotifKey {
  if (
    explicitMotif &&
    COVER_MOTIF_KEYS.includes(explicitMotif as CoverMotifKey)
  ) {
    return explicitMotif as CoverMotifKey;
  }

  const hay = `${category} ${title}`.toLowerCase();

  if (/\b(ai|artificial|automation|llm)\b/.test(hay)) return "ai-nodes";
  if (/\b(slow|speed|landing|vitals|load)\b/.test(hay)) return "speed-gauge";
  if (/\b(local|maps|malappuram|google business)\b/.test(hay)) return "map-pin";
  if (/\b(vs|compare|comparison)\b/.test(hay)) return "compare-venn";
  if (/\b(rank|seo|search|google)\b/.test(hay)) return "search-rank";
  if (/\b(roas|cpl|ads|campaign|paid)\b/.test(hay)) return "growth-chart";
  if (/\b(instagram|social|reels)\b/.test(hay)) return "social-phone";
  if (/\b(copywriting|copy|content|blog|articles)\b/.test(hay))
    return "copy-lines";
  if (/\b(email|newsletter|inbox)\b/.test(hay)) return "email";
  if (/\b(website|developer|next\.js|wordpress|web)\b/.test(hay))
    return "browser";
  if (/\b(pixel|ga4|tracking|analytics)\b/.test(hay))
    return "tracking-target";
  if (/\b(cac|cost|budget)\b/.test(hay)) return "cost-down";
  if (/\b(creative testing|split test|a\/b)\b/.test(hay)) return "ab-test";

  return "arcs";
}

export function CoverMotifSvg({
  motif,
  gradientId = "cover-motif-grad",
  className,
}: {
  motif: CoverMotifKey;
  gradientId?: string;
  className?: string;
}) {
  const stroke = `url(#${gradientId})`;
  const commonProps = {
    fill: "none",
    stroke,
    strokeWidth: 2.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      viewBox="0 0 240 240"
      width="240"
      height="240"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={COVER_TOKENS.electricViolet} />
          <stop offset="100%" stopColor={COVER_TOKENS.softViolet} />
        </linearGradient>
      </defs>

      {motif === "ai-nodes" && (
        <g>
          <path d="M58 156 L116 82 L182 142 L58 156 Z" {...commonProps} />
          <circle cx="58" cy="156" r="14" {...commonProps} />
          <circle cx="116" cy="82" r="16" {...commonProps} />
          <circle cx="182" cy="142" r="14" {...commonProps} />
          <path
            d="M174 54 L178 66 L190 70 L178 74 L174 86 L170 74 L158 70 L170 66 Z"
            {...commonProps}
          />
          <circle cx="116" cy="82" r="6" fill={COVER_TOKENS.brightViolet} />
        </g>
      )}

      {motif === "growth-chart" && (
        <g>
          <path
            d="M42 174 L92 136 L136 148 L194 74"
            {...commonProps}
          />
          <circle cx="42" cy="174" r="6" {...commonProps} />
          <circle cx="92" cy="136" r="6" {...commonProps} />
          <circle cx="136" cy="148" r="6" {...commonProps} />
          <circle cx="194" cy="74" r="13" {...commonProps} />
          <circle cx="194" cy="74" r="5" fill={COVER_TOKENS.brightViolet} />
        </g>
      )}

      {motif === "speed-gauge" && (
        <g>
          <path d="M44 160 A76 76 0 0 1 196 160" {...commonProps} />
          <path d="M68 160 L78 160 M162 160 L172 160 M120 96 L120 106" {...commonProps} />
          <path d="M120 160 L166 108" {...commonProps} />
          <circle cx="120" cy="160" r="8" fill={COVER_TOKENS.brightViolet} />
        </g>
      )}

      {motif === "search-rank" && (
        <g>
          <circle cx="106" cy="108" r="56" {...commonProps} />
          <path d="M148 150 L194 196" {...commonProps} />
          <path d="M76 122 L98 102 L114 112 L136 86" {...commonProps} />
          <circle cx="136" cy="86" r="5" fill={COVER_TOKENS.brightViolet} />
        </g>
      )}

      {motif === "map-pin" && (
        <g>
          <path
            d="M120 46 C90 46 68 68 68 98 C68 138 120 184 120 184 C120 184 172 138 172 98 C172 68 150 46 120 46 Z"
            {...commonProps}
          />
          <path d="M74 196 A58 18 0 0 0 166 196" {...commonProps} />
          <path d="M92 186 A34 10 0 0 0 148 186" {...commonProps} />
          <circle cx="120" cy="96" r="14" {...commonProps} />
          <circle cx="120" cy="96" r="6" fill={COVER_TOKENS.brightViolet} />
        </g>
      )}

      {motif === "social-phone" && (
        <g>
          <rect x="72" y="42" width="96" height="156" rx="20" {...commonProps} />
          <path d="M106 102 L144 122 L106 142 Z" {...commonProps} />
          <circle cx="120" cy="176" r="5" fill={COVER_TOKENS.brightViolet} />
        </g>
      )}

      {motif === "copy-lines" && (
        <g>
          <path d="M54 84 L182 84" {...commonProps} />
          <path d="M54 120 L152 120" {...commonProps} />
          <path d="M54 156 L124 156" {...commonProps} />
          <path d="M140 144 L140 168" {...commonProps} />
          <circle cx="182" cy="84" r="5" fill={COVER_TOKENS.brightViolet} />
        </g>
      )}

      {motif === "email" && (
        <g>
          <rect x="44" y="68" width="152" height="106" rx="16" {...commonProps} />
          <path d="M52 78 L120 130 L188 78" {...commonProps} />
          <circle cx="184" cy="72" r="8" fill={COVER_TOKENS.brightViolet} />
        </g>
      )}

      {motif === "browser" && (
        <g>
          <rect x="42" y="56" width="156" height="128" rx="16" {...commonProps} />
          <path d="M42 90 L198 90" {...commonProps} />
          <circle cx="64" cy="73" r="4" fill={COVER_TOKENS.brightViolet} />
          <circle cx="80" cy="73" r="3" {...commonProps} />
          <circle cx="96" cy="73" r="3" {...commonProps} />
          <path d="M142 126 L154 162 L164 148 L180 146 Z" {...commonProps} />
        </g>
      )}

      {motif === "tracking-target" && (
        <g>
          <circle cx="120" cy="120" r="56" {...commonProps} />
          <path d="M120 46 L120 78 M120 162 L120 194 M46 120 L78 120 M162 120 L194 120" {...commonProps} />
          <circle cx="120" cy="120" r="8" fill={COVER_TOKENS.brightViolet} />
        </g>
      )}

      {motif === "cost-down" && (
        <g>
          <path d="M46 80 L98 112 L136 96 L186 154" {...commonProps} />
          <circle cx="186" cy="154" r="16" {...commonProps} />
          <circle cx="186" cy="154" r="5" fill={COVER_TOKENS.brightViolet} />
        </g>
      )}

      {motif === "compare-venn" && (
        <g>
          <circle cx="96" cy="120" r="52" {...commonProps} />
          <circle cx="144" cy="120" r="52" {...commonProps} />
          <circle cx="120" cy="120" r="7" fill={COVER_TOKENS.brightViolet} />
        </g>
      )}

      {motif === "ab-test" && (
        <g>
          <rect x="44" y="64" width="66" height="112" rx="14" {...commonProps} />
          <rect x="130" y="64" width="66" height="112" rx="14" {...commonProps} />
          <circle cx="163" cy="96" r="8" fill={COVER_TOKENS.brightViolet} />
        </g>
      )}

      {motif === "arcs" && (
        <g>
          <path d="M62 178 A76 76 0 0 1 178 62" {...commonProps} />
          <path d="M88 178 A52 52 0 0 1 178 88" {...commonProps} />
          <path d="M114 178 A28 28 0 0 1 178 114" {...commonProps} />
          <circle cx="178" cy="62" r="6" fill={COVER_TOKENS.brightViolet} />
        </g>
      )}
    </svg>
  );
}
