import { chromium } from "playwright";

const BASE_URL = process.env.HERO_CHECK_URL || "http://localhost:3000";

interface Viewport {
  width: number;
  height: number;
}

const VIEWPORTS: Viewport[] = [
  { width: 1366, height: 633 },
  { width: 1280, height: 720 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 360, height: 740 },
];

function intersects(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number }
) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  let failures = 0;

  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto(BASE_URL, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(950);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );

    const hero = page.locator("section").first();
    const heroBox = await hero.boundingBox();
    const h1Box = await page.locator("h1").first().boundingBox();
    const connectBtn = await hero
      .getByRole("link", { name: /let's connect/i })
      .boundingBox();
    const resumeBtn = await hero
      .getByRole("link", { name: /resume/i })
      .boundingBox();
    const paragraphBox = await hero.locator("p").first().boundingBox();

    const H = heroBox?.height ?? vp.height;
    const isDesktop = vp.width >= 1024;

    const btnHitsName =
      (h1Box && connectBtn && intersects(h1Box, connectBtn)) ||
      (h1Box && resumeBtn && intersects(h1Box, resumeBtn));

    const btnClearance =
      h1Box && connectBtn ? h1Box.y - (connectBtn.y + connectBtn.height) : 0;

    const nameWidthPct = h1Box ? (h1Box.width / vp.width) * 100 : 0;
    const nameHeightPct = h1Box ? (h1Box.height / H) * 100 : 0;
    const paraTopPct = paragraphBox ? (paragraphBox.y / H) * 100 : 0;
    const leftEdgeAligned =
      h1Box && connectBtn ? Math.abs(h1Box.x - connectBtn.x) <= 2 : false;

    const FACE_BOX = {
      x: vp.width * 0.43,
      y: H * 0.15,
      width: vp.width * 0.14,
      height: H * 0.25,
    };

    const textCoversFace =
      (paragraphBox && intersects(paragraphBox, FACE_BOX)) ||
      (connectBtn && intersects(connectBtn, FACE_BOX));

    let passed = !overflow && !btnHitsName && !textCoversFace;
    if (isDesktop) {
      passed =
        passed &&
        nameWidthPct >= 92 &&
        nameHeightPct >= 38 &&
        nameHeightPct <= 52 &&
        paraTopPct >= 26 &&
        paraTopPct <= 32 &&
        btnClearance >= 24 &&
        leftEdgeAligned;
    }

    if (!passed) failures++;

    console.log(
      `[${passed ? "PASS" : "FAIL"}] ${vp.width}x${vp.height} | overflow=${overflow} | nameW=${nameWidthPct.toFixed(
        1
      )}% | nameH=${nameHeightPct.toFixed(1)}% | paraTop=${paraTopPct.toFixed(
        1
      )}% | btnGap=${btnClearance.toFixed(0)}px | leftAligned=${leftEdgeAligned} | faceClear=${!textCoversFace}`
    );
  }

  await browser.close();
  if (failures > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
