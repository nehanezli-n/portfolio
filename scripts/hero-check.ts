import { chromium } from "playwright";
import sharp from "sharp";
import { HERO_CONFIG } from "../lib/hero.config";

const BASE_URL = process.env.HERO_CHECK_URL || "http://localhost:3000";

const VIEWPORTS = [
  { width: 1366, height: 633 },
  { width: 1280, height: 720 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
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
  const { data: portraitAlpha, info: portraitInfo } = await sharp(
    "public/images/neha.webp"
  )
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const browser = await chromium.launch();
  const page = await browser.newPage();
  let failures = 0;

  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto(BASE_URL, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1000);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );

    const hero = page.locator("section").first();
    const heroBox = await hero.boundingBox();
    const h1 = hero.locator("h1").first();
    const h1Box = await h1.boundingBox();
    const connectBtn = await hero
      .getByRole("link", { name: /let's connect/i })
      .boundingBox();
    const paragraphBox = await hero.locator("p").first().boundingBox();
    const portraitBox = await hero.locator("img:visible").first().boundingBox();

    const styles = await h1.evaluate((el) => {
      const cs = getComputedStyle(el);
      return { opacity: cs.opacity, mixBlendMode: cs.mixBlendMode };
    });

    const letters = await hero.locator("[data-letter]").all();
    const letterBoxes = await Promise.all(
      letters.map(async (loc) => ({
        char: (await loc.getAttribute("data-letter")) || "",
        box: await loc.boundingBox(),
      }))
    );

    // Hide portrait, glow, grain, paragraph, and buttons to capture glyph pixels alone on black
    await page.evaluate(() => {
      const heroEl = document.querySelector("section");
      if (!heroEl) return;
      heroEl.querySelectorAll("img, p, a, button, .bg-hero-glow").forEach((el) => {
        (el as HTMLElement).style.visibility = "hidden";
      });
    });

    const shotBuffer = await page.screenshot({ type: "png" });
    const { data: shotData, info: shotInfo } = await sharp(shotBuffer)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const hiddenShares: { char: string; hiddenPct: number }[] = [];

    if (portraitBox) {
      for (const item of letterBoxes) {
        if (!item.box) continue;
        const x0 = Math.max(0, Math.floor(item.box.x));
        const y0 = Math.max(0, Math.floor(item.box.y));
        const x1 = Math.min(shotInfo.width, Math.ceil(item.box.x + item.box.width));
        const y1 = Math.min(shotInfo.height, Math.ceil(item.box.y + item.box.height));

        let totalGlyphPixels = 0;
        let hiddenGlyphPixels = 0;

        for (let y = y0; y < y1; y++) {
          for (let x = x0; x < x1; x++) {
            const si = (y * shotInfo.width + x) * 4;
            const lum = shotData[si] + shotData[si + 1] + shotData[si + 2];
            if (lum > 60) {
              totalGlyphPixels++;
              const u = (x - portraitBox.x) / portraitBox.width;
              const v = (y - portraitBox.y) / portraitBox.height;
              if (u >= 0 && u < 1 && v >= 0 && v < 1) {
                const px = Math.floor(u * portraitInfo.width);
                const py = Math.floor(v * portraitInfo.height);
                const alpha =
                  portraitAlpha[(py * portraitInfo.width + px) * 4 + 3];
                if (alpha > 128) {
                  hiddenGlyphPixels++;
                }
              }
            }
          }
        }

        const hiddenPct =
          totalGlyphPixels > 0
            ? (hiddenGlyphPixels / totalGlyphPixels) * 100
            : 0;
        hiddenShares.push({ char: item.char, hiddenPct });
      }
    }

    const H = heroBox?.height ?? vp.height;
    const btnGap =
      h1Box && connectBtn ? h1Box.y - (connectBtn.y + connectBtn.height) : 0;

    const FACE_BOX = {
      x: vp.width * HERO_CONFIG.FACE_BOX.xMin,
      y: H * HERO_CONFIG.FACE_BOX.yMin,
      width:
        vp.width * (HERO_CONFIG.FACE_BOX.xMax - HERO_CONFIG.FACE_BOX.xMin),
      height: H * (HERO_CONFIG.FACE_BOX.yMax - HERO_CONFIG.FACE_BOX.yMin),
    };

    const faceClear =
      !(h1Box && intersects(h1Box, FACE_BOX)) &&
      !(paragraphBox && intersects(paragraphBox, FACE_BOX)) &&
      !(connectBtn && intersects(connectBtn, FACE_BOX));

    // Indices: 0=N, 1=E, 2=H, 3=A (last of NEHA), 4=N (first of NEZLI), 5=E, 6=Z, 7=L, 8=I
    const aHidden = hiddenShares[3]?.hiddenPct ?? 0;
    const nHidden = hiddenShares[4]?.hiddenPct ?? 0;
    const othersOk = hiddenShares
      .filter((_, idx) => idx !== 3 && idx !== 4)
      .every((s) => s.hiddenPct <= 2);

    const passed =
      !overflow &&
      styles.opacity === "1" &&
      styles.mixBlendMode === "normal" &&
      aHidden >= 25 &&
      aHidden <= 50 &&
      nHidden >= 25 &&
      nHidden <= 50 &&
      othersOk &&
      btnGap >= 40 &&
      faceClear;

    if (!passed) failures++;

    console.log(
      `[${passed ? "PASS" : "FAIL"}] ${vp.width}x${vp.height} | A=${aHidden.toFixed(
        1
      )}% | N=${nHidden.toFixed(1)}% | othersMax=${Math.max(
        ...hiddenShares
          .filter((_, idx) => idx !== 3 && idx !== 4)
          .map((s) => s.hiddenPct),
        0
      ).toFixed(1)}% | btnGap=${btnGap.toFixed(
        0
      )}px | overflow=${overflow} | faceClear=${faceClear}`
    );
  }

  await browser.close();
  if (failures > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
