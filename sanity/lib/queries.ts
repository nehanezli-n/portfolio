import { defineQuery, stegaClean } from "next-sanity";
import { client } from "./client";

export interface SanityCertification {
  _id: string;
  issuer: string | null;
  name: string | null;
  logoUrl: string | null;
  logoAlt: string | null;
  year: number | null;
  credentialUrl: string | null;
}

export interface HomeCertificationsData {
  nameLine1: string | null;
  nameLine2: string | null;
  certificationsEyebrow: string | null;
  certificationsHeading: string | null;
  certifications: SanityCertification[] | null;
}

export interface AboutCertificationsData {
  certificates: SanityCertification[] | null;
}

export const HOME_CERTIFICATIONS_QUERY = defineQuery(`*[
  _type == "homePage" && _id == "homePage"
][0]{
  nameLine1,
  nameLine2,
  certificationsEyebrow,
  certificationsHeading,
  certifications[]->{
    _id,
    issuer,
    name,
    "logoUrl": logo.asset->url,
    "logoAlt": logo.alt,
    year,
    credentialUrl
  }
}`);

export const ABOUT_CERTIFICATIONS_QUERY = defineQuery(`*[
  _type == "aboutPage" && _id == "aboutPage"
][0]{
  certificates[]->{
    _id,
    issuer,
    name,
    "logoUrl": logo.asset->url,
    "logoAlt": logo.alt,
    year,
    credentialUrl
  }
}`);

export function cleanStr(value: string | null | undefined): string {
  return stegaClean(value ?? "") || "";
}

export function mapSanityCertifications(
  items: SanityCertification[] | null | undefined
) {
  return (items ?? []).flatMap((c) => {
    const issuer = cleanStr(c.issuer);
    const name = cleanStr(c.name);
    const logoSrc = cleanStr(c.logoUrl);
    if (!issuer || !name || !logoSrc) return [];
    return [
      {
        id: cleanStr(c._id) || `${issuer}-${name}`,
        issuer,
        name,
        logoSrc,
        logoAlt: cleanStr(c.logoAlt) || `${issuer} logo`,
        year: c.year ?? null,
        credentialUrl: cleanStr(c.credentialUrl) || null,
      },
    ];
  });
}

export async function fetchHomeCertifications(): Promise<HomeCertificationsData | null> {
  try {
    return await client.fetch<HomeCertificationsData | null>(
      HOME_CERTIFICATIONS_QUERY,
      {},
      { next: { revalidate: 60 } }
    );
  } catch {
    return null;
  }
}

export async function fetchAboutCertifications(): Promise<AboutCertificationsData | null> {
  try {
    return await client.fetch<AboutCertificationsData | null>(
      ABOUT_CERTIFICATIONS_QUERY,
      {},
      { next: { revalidate: 60 } }
    );
  } catch {
    return null;
  }
}
