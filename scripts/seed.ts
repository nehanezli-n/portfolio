import fs from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";

const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "sdnuaij5";
const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!token) {
  console.error(
    "Missing SANITY_API_WRITE_TOKEN. Set it locally in .env.local or pass it in the environment."
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2026-01-01",
  token,
  useCdn: false,
});

const CERTS = [
  {
    _id: "cert-meta-media-buying",
    issuer: "Meta",
    name: "Media Buying Professional",
    logoFile: "meta.svg",
    logoAlt: "Meta logo",
    order: 1,
  },
  {
    _id: "cert-hubspot-content-marketing",
    issuer: "HubSpot",
    name: "Content Marketing",
    logoFile: "hubspot.svg",
    logoAlt: "HubSpot logo",
    order: 2,
  },
  {
    _id: "cert-google-ads-video",
    issuer: "Google",
    name: "Google Ads Video",
    logoFile: "google-ads.svg",
    logoAlt: "Google Ads logo",
    order: 3,
  },
  {
    _id: "cert-google-analytics",
    issuer: "Google",
    name: "Google Analytics Certification",
    logoFile: "google-analytics.svg",
    logoAlt: "Google Analytics logo",
    order: 4,
  },
];

async function uploadLogo(fileName: string) {
  const filePath = path.join(process.cwd(), "public", "images", "certs", fileName);
  const buffer = fs.readFileSync(filePath);
  const asset = await client.assets.upload("image", buffer, {
    filename: fileName,
    contentType: "image/svg+xml",
  });
  return asset._id;
}

async function seed() {
  for (const cert of CERTS) {
    const assetId = await uploadLogo(cert.logoFile);
    await client.createIfNotExists({
      _id: cert._id,
      _type: "certification",
      issuer: cert.issuer,
      name: cert.name,
      order: cert.order,
      logo: {
        _type: "image",
        asset: { _type: "reference", _ref: assetId },
        alt: cert.logoAlt,
      },
    });
    console.log(`Ensured certification: ${cert._id}`);
  }

  const certRefs = CERTS.map((c) => ({
    _type: "reference",
    _key: c._id,
    _ref: c._id,
  }));

  await client.createIfNotExists({
    _id: "homePage",
    _type: "homePage",
    nameLine1: "Neha",
    nameLine2: "Nezli",
  });

  const existingHome = await client.getDocument("homePage");
  const homePatch: Record<string, unknown> = {
    certificationsEyebrow: "Certifications",
    certificationsHeading: "Where I've trained",
    certifications: certRefs,
  };
  if (!existingHome?.nameLine1) {
    homePatch.nameLine1 = "Neha";
  }
  if (!existingHome?.nameLine2 || existingHome.nameLine2 === "Nezli N") {
    homePatch.nameLine2 = "Nezli";
  }

  await client.patch("homePage").set(homePatch).commit();

  const homeDraft = await client.getDocument("drafts.homePage");
  if (homeDraft) {
    const draftPatch: Record<string, unknown> = {
      certificationsEyebrow: "Certifications",
      certificationsHeading: "Where I've trained",
      certifications: certRefs,
    };
    if (homeDraft.nameLine2 === "Nezli N") {
      draftPatch.nameLine2 = "Nezli";
    }
    await client.patch("drafts.homePage").set(draftPatch).commit();
  }

  await client.createIfNotExists({
    _id: "aboutPage",
    _type: "aboutPage",
  });

  await client
    .patch("aboutPage")
    .set({ certificates: certRefs })
    .commit();

  const aboutDraft = await client.getDocument("drafts.aboutPage");
  if (aboutDraft) {
    await client
      .patch("drafts.aboutPage")
      .set({ certificates: certRefs })
      .commit();
  }

  console.log("Seeded certifications and patched homePage + aboutPage.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
