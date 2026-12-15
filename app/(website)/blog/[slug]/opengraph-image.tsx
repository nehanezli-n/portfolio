import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getPostBySlug } from "@/lib/mdx";
import { COVER_DIMENSIONS, COVER_TOKENS } from "@/lib/cover/tokens";
import { splitCoverTitle } from "@/lib/cover/title";
import { CoverMotifSvg, inferMotif } from "@/lib/cover/motifs";

export const size = {
  width: COVER_DIMENSIONS.width,
  height: COVER_DIMENSIONS.height,
};

export const contentType = "image/png";

export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return [
    {
      id: "og",
      alt: `Cover graphic for ${post?.title ?? "Neha Nezli N Blog"}`,
      size,
      contentType,
    },
  ];
}

export default async function BlogOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const title = post?.title ?? "Field Notes";
  const category = post?.category ?? "Strategy";
  const number = post?.number ?? "01";

  const { lines, fontSizePx } = splitCoverTitle(title, post?.coverTitle);
  const motif = inferMotif(category, title, post?.coverMotif);

  const fontPath = path.join(
    process.cwd(),
    "public",
    "fonts",
    "LeagueGothic-Regular.ttf"
  );
  const fontData = fs.readFileSync(fontPath);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          position: "relative",
          backgroundColor: COVER_TOKENS.bg,
          backgroundImage: `radial-gradient(circle at 78% 28%, rgba(143, 0, 255, 0.55) 0%, rgba(143, 0, 255, 0.18) 40%, rgba(10, 8, 16, 0) 70%), radial-gradient(circle at 12% 88%, rgba(59, 10, 143, 0.35) 0%, rgba(10, 8, 16, 0) 68%), linear-gradient(145deg, ${COVER_TOKENS.bg} 0%, ${COVER_TOKENS.bgGradientTo} 100%)`,
          border: `1px solid ${COVER_TOKENS.border}`,
        }}
      >
        {/* Right-side motif */}
        <div
          style={{
            position: "absolute",
            right: "64px",
            top: "150px",
            width: "330px",
            height: "330px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CoverMotifSvg
            motif={motif}
            gradientId={`og-motif-${slug}`}
          />
        </div>

        {/* Top row: Category pill + Number */}
        <div
          style={{
            display: "flex",
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "9999px",
              border: `1px solid ${COVER_TOKENS.pillBorder}`,
              backgroundColor: COVER_TOKENS.pillBg,
              padding: "10px 24px",
              color: COVER_TOKENS.softViolet,
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            {category}
          </div>

          <div
            style={{
              display: "flex",
              color: COVER_TOKENS.mutedBone,
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            {number}
          </div>
        </div>

        {/* Bottom-left block: Display title + Footer */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "58%",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "League Gothic",
              lineHeight: 0.88,
              letterSpacing: "-0.01em",
            }}
          >
            {lines.map((line, idx) => {
              const isLast = idx === lines.length - 1 && lines.length > 1;
              return (
                <div
                  key={`${line}-${idx}`}
                  style={{
                    display: "flex",
                    fontSize: `${fontSizePx}px`,
                    color: isLast
                      ? COVER_TOKENS.brightViolet
                      : COVER_TOKENS.bone,
                  }}
                >
                  {line}
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: "flex",
              color: COVER_TOKENS.mutedBone,
              fontSize: "17px",
              fontWeight: 600,
              letterSpacing: "0.2em",
            }}
          >
            NEHA NEZLI N · FIELD NOTES
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "League Gothic",
          data: fontData,
          style: "normal",
          weight: 400,
        },
      ],
    }
  );
}
