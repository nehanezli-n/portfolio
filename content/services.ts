export interface ServiceCardItem {
  id: string;
  slug: string;
  title: string;
  brief: string;
  href: string;
  iconName:
    | "TrendingUp"
    | "Code2"
    | "Share2"
    | "Search"
    | "PenLine"
    | "Mail"
    | "FileText";
  hasDedicatedPage: boolean;
  deliverables: string[];
  idealFor: string;
}

export const SERVICES_SECTION = {
  eyebrow: "Services",
  heading: "What I Bring to the Table",
  items: [
    {
      id: "performance-marketing",
      slug: "performance-marketing",
      title: "Performance Marketing",
      brief:
        "Meta and Google campaigns built around cost per lead and return on ad spend, not vanity reach. Tested weekly, scaled only when the numbers hold.",
      href: "/services/performance-marketing",
      iconName: "TrendingUp",
      hasDedicatedPage: true,
      deliverables: [
        "Ad account audit and tracking setup (GA4, Meta CAPI, Google Tag)",
        "Audience research, offer framing and creative testing",
        "Weekly bid, budget and cost-per-lead tuning",
        "Plain-language reporting tied to enquiries and sales",
      ],
      idealFor:
        "Service businesses, online stores and B2B teams ready to turn ad spend into steady enquiries.",
    },
    {
      id: "web-development",
      slug: "web-development",
      title: "Web Development",
      brief:
        "Fast, mobile-first websites built to turn visits into enquiries, with clean code, solid SEO foundations and pages that load in a blink.",
      href: "/services/web-development",
      iconName: "Code2",
      hasDedicatedPage: true,
      deliverables: [
        "Clear page wireframes and conversion-focused UI design",
        "Next.js and React builds tuned for fast mobile loading",
        "Technical SEO, schema markup and analytics tracking",
        "Accessible forms, CRM or email connections and CMS setup",
      ],
      idealFor:
        "Business owners whose current site loses paid or organic visitors before they enquire.",
    },
    {
      id: "social-media-marketing",
      slug: "social-media-marketing",
      title: "Social Media Marketing",
      brief:
        "Content calendars, creative direction and community management that give your brand a clear voice and a steady audience.",
      href: "/services/social-media-marketing",
      iconName: "Share2",
      hasDedicatedPage: true,
      deliverables: [
        "Channel positioning and monthly content pillars",
        "Short-form video and carousel creative direction",
        "Consistent posting schedule and comment/DM engagement",
        "Using top organic posts to inform paid ad creative",
      ],
      idealFor:
        "Brands building trust and recall so buyers already know them before the first call.",
    },
    {
      id: "seo",
      slug: "seo",
      title: "SEO",
      brief:
        "Technical fixes, keyword mapping and local search work that help the right people find you without paying for every click.",
      href: "/services#seo",
      iconName: "Search",
      hasDedicatedPage: false,
      deliverables: [
        "Fixing crawl, indexing and page-speed bottlenecks",
        "Buyer-intent keyword mapping and page briefs",
        "Local SEO, Google Business Profile and schema markup",
      ],
      idealFor:
        "Businesses looking to build steady organic leads over three to six months.",
    },
    {
      id: "copywriting",
      slug: "copywriting",
      title: "Copywriting",
      brief:
        "Headlines, landing pages and ad copy that sound like a person and earn a reply.",
      href: "/services#copywriting",
      iconName: "PenLine",
      hasDedicatedPage: false,
      deliverables: [
        "Landing page and website messaging structure",
        "Paid ad hooks, primary copy and short video scripts",
        "Clearer offer positioning and objection handling",
      ],
      idealFor:
        "Teams with a good product that struggles to explain its value quickly.",
    },
    {
      id: "email-marketing",
      slug: "email-marketing",
      title: "Email Marketing",
      brief:
        "Welcome flows, launches and win-back sequences your subscribers actually open, segmented and measured.",
      href: "/services#email-marketing",
      iconName: "Mail",
      hasDedicatedPage: false,
      deliverables: [
        "Automated welcome, follow-up and win-back email flows",
        "Monthly campaign calendar and list segmentation",
        "List cleanup and subject-line split testing",
      ],
      idealFor:
        "Businesses leaving repeat orders or warm leads sitting in their email list.",
    },
    {
      id: "content-marketing",
      slug: "content-marketing",
      title: "Content Marketing",
      brief:
        "Articles, guides and long-form assets that answer real questions and build trust before the first sales call.",
      href: "/services/content-marketing",
      iconName: "FileText",
      hasDedicatedPage: true,
      deliverables: [
        "Search-led topic planning based on real buyer questions",
        "Long-form articles, comparison guides and case studies",
        "Repurposing content across email and social channels",
      ],
      idealFor:
        "Businesses where buyers research carefully before reaching out.",
    },
  ] satisfies ServiceCardItem[],
} as const;
