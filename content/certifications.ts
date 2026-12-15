export interface CertificationItem {
  id: string;
  issuer: string;
  name: string;
  logoSrc: string;
  logoAlt: string;
  year?: number | null;
  credentialUrl?: string | null;
}

export const CERTIFICATIONS_SECTION = {
  eyebrow: "Certifications",
  heading: "Where I've trained",
  items: [
    {
      id: "cert-meta-media-buying",
      issuer: "Meta",
      name: "Media Buying Professional",
      logoSrc: "/images/certs/meta.svg",
      logoAlt: "Meta logo",
      year: null,
      credentialUrl: null,
    },
    {
      id: "cert-hubspot-content-marketing",
      issuer: "HubSpot",
      name: "Content Marketing",
      logoSrc: "/images/certs/hubspot.svg",
      logoAlt: "HubSpot logo",
      year: null,
      credentialUrl: null,
    },
    {
      id: "cert-google-ads-video",
      issuer: "Google",
      name: "Google Ads Video",
      logoSrc: "/images/certs/google-ads.svg",
      logoAlt: "Google Ads logo",
      year: null,
      credentialUrl: null,
    },
    {
      id: "cert-google-analytics",
      issuer: "Google",
      name: "Google Analytics Certification",
      logoSrc: "/images/certs/google-analytics.svg",
      logoAlt: "Google Analytics logo",
      year: null,
      credentialUrl: null,
    },
  ] satisfies CertificationItem[],
} as const;
