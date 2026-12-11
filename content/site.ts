export interface StatItem {
  id: string;
  value: string;
  suffix: string;
  label: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export const SITE = {
  name: "Neha Nezli N",
  shortName: "Neha Nezli",
  role: "AI Digital Marketing Strategist",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@nehanezli.com",
  whatsapp: "https://wa.me/918111843523",
  linkedin: "https://www.linkedin.com/in/neha-nezli/",
  instagram: "https://www.instagram.com/everr.neha/",
  resumeUrl:
    process.env.NEXT_PUBLIC_RESUME_URL ||
    "https://www.linkedin.com/in/neha-nezli/",
  locationNote: "Based in Malappuram, Kerala — working with businesses everywhere",
  seoDescription:
    "Best digital marketing expert in Malappuram. I run the ads, build the website and plan the social content for businesses that want real customers, not just clicks.",
  hero: {
    eyebrow: "Neha Nezli N",
    headline: "Neha Nezli N",
    supporting:
      "From scroll-stopping content to high-performing campaigns and websites, I help brands build a stronger digital presence.",
    portraitSrc: "/images/neha.webp",
    portraitAlt: "Neha Nezli N, AI digital marketing strategist",
  },
  marqueeServices: [
    "Performance Marketing",
    "Web Development",
    "Social Media Marketing",
    "SEO",
    "Copywriting",
    "Email Marketing",
    "Content Marketing",
  ],
  shortAbout: {
    eyebrow: "About",
    heading: "A Brief Introduction",
    copy: "I'm Neha, a digital marketer from Malappuram. Businesses looking for the best digital marketing expert in Malappuram usually want one person who can connect the dots instead of running disconnected tasks. I handle the ads that bring people in, the website that turns visits into enquiries, and the social posts that keep your brand in mind.",
    ctaLabel: "More about me",
    ctaHref: "/about",
    aboutImageSrc: "/images/neha-about.webp",
    aboutImageAlt: "Neha Nezli N, AI digital marketing strategist",
    stats: [
      {
        id: "projects",
        value: "45",
        suffix: "+",
        label: "Projects",
      },
      {
        id: "clients",
        value: "20",
        suffix: "+",
        label: "Clients",
      },
      {
        id: "feedback",
        value: "100",
        suffix: "%",
        label: "Positive feedbacks",
      },
    ] satisfies StatItem[],
  },
  finalCta: {
    eyebrow: "Next step",
    heading: "Tell me what you're selling and where it's stuck.",
    description:
      "I'll look at your ads, your website and your social pages, and tell you plainly what's working, what isn't and what I'd do first.",
    primaryLabel: "Let's connect",
    primaryHref: "/contact",
    secondaryLabel: "Resume",
    whatsappLabel: "Prefer chat? Message me on WhatsApp",
  },
  footer: {
    ctaHeading: "Got a business that needs more customers? Tell me about it.",
    brandLine:
      "Digital marketer from Kerala. I help small and growing businesses get found, get enquiries and keep customers coming back.",
    servicesLine: "Performance Marketing · Web Development · Social Media Marketing",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    {
      label: "Services",
      href: "/services",
      children: [
        {
          label: "Performance Marketing",
          href: "/services/performance-marketing",
          description: "Meta and Google ad campaigns built around lead cost and return.",
        },
        {
          label: "Web Development",
          href: "/services/web-development",
          description: "Fast, mobile-first websites built to turn visits into enquiries.",
        },
        {
          label: "Social Media Marketing",
          href: "/services/social-media-marketing",
          description: "Content calendars, creative direction and steady community growth.",
        },
      ],
    },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/everr.neha/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/neha-nezli/" },
    { label: "WhatsApp", href: "https://wa.me/918111843523" },
  ],
} as const;

export function getActiveSocials() {
  return SITE.socials.filter(
    (item) => Boolean(item.href) && !item.href.includes("{{")
  );
}
