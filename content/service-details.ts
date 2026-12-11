export interface ServiceStepItem {
  step: string;
  title: string;
  description: string;
}

export interface ServiceReasonItem {
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceDetailContent {
  seoTitle: string;
  seoDescription: string;
  keywordLead: string;
  whyHeading: string;
  howIWork: ServiceStepItem[];
  whyChooseMe: ServiceReasonItem[];
  faqs: ServiceFaqItem[];
}

export const SERVICE_DETAILS: Record<string, ServiceDetailContent> = {
  "performance-marketing": {
    seoTitle:
      "Performance Marketing — Best Performance Marketing Expert in Malappuram",
    seoDescription:
      "Work with the Best performance marketing expert in Malappuram. Meta and Google ad campaigns built around lead cost, tracking and real enquiries.",
    keywordLead: "Best performance marketing expert in Malappuram",
    whyHeading: "Why You Should Choose Me as your Performance Marketer",
    howIWork: [
      {
        step: "01",
        title: "Account & Tracking Audit",
        description:
          "I review your past ad accounts, pixel/GA4 setup and landing pages so we know where budget was leaking before spending another rupee.",
      },
      {
        step: "02",
        title: "Offer & Audience Mapping",
        description:
          "We sharpen the offer and split audiences by intent so your ads speak directly to people ready to enquire or buy.",
      },
      {
        step: "03",
        title: "Structured Creative Testing",
        description:
          "I launch clear hook, visual and copy variations side by side so we see which message earns clicks and leads.",
      },
      {
        step: "04",
        title: "Weekly Optimisation & Reporting",
        description:
          "Every week I trim wasted spend, scale winning ad sets and send a plain-language summary tied to real leads.",
      },
    ],
    whyChooseMe: [
      {
        title: "Direct, hands-on account management",
        description:
          "You work straight with me from strategy to daily ad checks, with zero hand-offs to junior executives.",
      },
      {
        title: "Ads + landing page alignment",
        description:
          "Because I also build websites, I fix the page people land on instead of blaming the algorithm when conversions drop.",
      },
      {
        title: "Focus on lead quality, not vanity clicks",
        description:
          "I track cost per qualified enquiry and real sales feedback, not just cheap impressions or link clicks.",
      },
      {
        title: "Transparent weekly numbers",
        description:
          "You always know what was spent, what worked, what was paused and what we are testing next.",
      },
    ],
    faqs: [
      {
        question: "What platforms do you run paid ads on?",
        answer:
          "I primarily run Meta Ads (Instagram and Facebook) and Google Ads (Search, Display and YouTube), choosing the platform based on where your buyers actually search or scroll.",
      },
      {
        question: "How much ad budget do I need to get started?",
        answer:
          "It depends on your industry and local competition. We start with a practical test budget large enough to gather clear data within the first two to three weeks, then scale what works.",
      },
      {
        question: "How soon can I expect to see leads or enquiries?",
        answer:
          "Paid campaigns can start bringing clicks and enquiries within days of launch, though the first two to four weeks are focused on testing creatives and narrowing down lead cost.",
      },
      {
        question: "Do you handle ad creatives and copywriting too?",
        answer:
          "Yes. I write the ad hooks, headlines and primary text, and provide clear creative briefs or layouts so every ad matches your landing page.",
      },
      {
        question: "Can you fix my Meta Pixel and Google Analytics tracking?",
        answer:
          "Yes. Proper conversion tracking via GA4, Google Tag Manager and Meta Pixel/Conversions API is the very first step before scaling spend.",
      },
      {
        question: "What if I already ran ads before and got poor-quality leads?",
        answer:
          "That usually happens due to broad targeting, weak qualification on the form, or a mismatch between the ad and landing page. I audit those gaps first and tighten both the ad angle and the enquiry flow.",
      },
      {
        question: "Do I pay the ad spend directly to Meta or Google?",
        answer:
          "Yes. Your ad spend stays in your own ad account and is billed directly by Meta or Google. My fee covers strategy, setup, testing and ongoing management.",
      },
      {
        question: "How often will I receive campaign reports?",
        answer:
          "You get clear weekly updates and a monthly summary covering spend, leads, cost per lead and next steps.",
      },
      {
        question: "Do you work with local businesses in Malappuram and across Kerala?",
        answer:
          "Yes. I work with local service businesses in Malappuram as well as brands across Kerala and remote clients elsewhere.",
      },
      {
        question: "Can I pause or stop campaigns whenever I need to?",
        answer:
          "Yes. You retain full ownership of your ad accounts and data, with no lock-in retainers.",
      },
    ],
  },
  "web-development": {
    seoTitle:
      "Web Development — Best Freelance Web Developer in Malappuram",
    seoDescription:
      "Work with the best Freelance web developer in Malappuram. Fast, mobile-first websites engineered for SEO and real enquiries.",
    keywordLead: "best Freelance web developer in Malappuram",
    whyHeading: "Why You Should Choose Me as your Web Developer",
    howIWork: [
      {
        step: "01",
        title: "Goal & Structure Planning",
        description:
          "Before writing code, we map out what visitors need to understand first and the exact path to contact or buy.",
      },
      {
        step: "02",
        title: "Clean UI & Mobile-First Build",
        description:
          "I design and build responsive pages using modern Next.js and React so the site feels fast and effortless on mobile data.",
      },
      {
        step: "03",
        title: "Technical SEO & Tracking Setup",
        description:
          "Every page ships with clean semantic headings, metadata, schema markup, fast images and working analytics.",
      },
      {
        step: "04",
        title: "Speed Check & Smooth Launch",
        description:
          "I test forms, mobile layouts and Core Web Vitals before launch so your site is ready for both organic search and paid traffic.",
      },
    ],
    whyChooseMe: [
      {
        title: "Built by a marketer who codes",
        description:
          "Your website isn't just a pretty brochure — every headline, section and form is structured to convert visitors into enquiries.",
      },
      {
        title: "Fast mobile performance",
        description:
          "I avoid bloated templates and heavy plugins so pages load quickly on phones, helping both SEO rankings and ad conversion rates.",
      },
      {
        title: "SEO-ready from day one",
        description:
          "Clean URLs, structured data, proper heading hierarchy and fast rendering are baked into the build, not bolted on later.",
      },
      {
        title: "Full ownership of your site",
        description:
          "You own your domain, code, hosting and content with straightforward handover and support.",
      },
    ],
    faqs: [
      {
        question: "What kind of websites do you build?",
        answer:
          "I build business websites, personal portfolios, service landing pages and fast content-driven sites tailored to convert visitors into enquiries.",
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "A focused landing page usually takes one to two weeks, while a full multi-page business website takes three to five weeks depending on content readiness.",
      },
      {
        question: "Will my website work properly on mobile phones?",
        answer:
          "Yes. Every layout is built mobile-first and tested across phone, tablet and desktop screen sizes before launch.",
      },
      {
        question: "Is SEO included when you build my website?",
        answer:
          "Yes. On-page technical SEO — clean heading structure, meta titles/descriptions, sitemap, robots.txt, schema markup and fast image loading — is included in every build.",
      },
      {
        question: "Can you redesign my existing slow website?",
        answer:
          "Yes. I can rebuild your current site from scratch for better speed, clearer messaging and higher enquiry rates while preserving your important URLs.",
      },
      {
        question: "Will I be able to edit text and blog posts myself?",
        answer:
          "Yes. I can set up an easy content workflow so you can update copy, case studies or blog articles without touching code.",
      },
      {
        question: "Can you connect WhatsApp, contact forms and analytics?",
        answer:
          "Yes. Direct WhatsApp chat links, validated email contact forms, GA4 and Meta Pixel tracking are all set up cleanly.",
      },
      {
        question: "Do you write the website copy too, or do I provide it?",
        answer:
          "I can help structure and polish your website copy so it is clear, persuasive and natural, or work from copy you already have.",
      },
      {
        question: "What happens after the website goes live?",
        answer:
          "I verify live indexing, run speed and mobile checks, and stay available for ongoing updates or marketing campaigns.",
      },
      {
        question: "Do you work with clients in Malappuram and outside Kerala?",
        answer:
          "Yes. I work with businesses in Malappuram, across Kerala and remotely with clients anywhere.",
      },
    ],
  },
  "social-media-marketing": {
    seoTitle:
      "Social Media Marketing — Best Social Media Marketing Strategist in Malappuram",
    seoDescription:
      "Work with the Best social media marketing strategist in Malappuram. Content calendars, creative direction and steady community growth.",
    keywordLead: "Best social media marketing strategist in Malappuram",
    whyHeading: "Why You Should Choose Me as your Social Media Strategist",
    howIWork: [
      {
        step: "01",
        title: "Profile & Audience Audit",
        description:
          "I review your current bio, highlights, past posts and competitors to spot what your audience actually responds to.",
      },
      {
        step: "02",
        title: "Content Pillars & Monthly Calendar",
        description:
          "We define clear content themes mixing education, proof, behind-the-scenes and offers so posting never feels random.",
      },
      {
        step: "03",
        title: "Creative Direction & Scripts",
        description:
          "I prepare hooks, reel concepts, carousel outlines and captions written in a natural voice that sounds like your brand.",
      },
      {
        step: "04",
        title: "Consistent Publishing & Review",
        description:
          "We publish on a steady schedule, track saves, shares and profile visits, and feed top organic angles into paid ads.",
      },
    ],
    whyChooseMe: [
      {
        title: "Strategy tied to business enquiries",
        description:
          "I don't chase random trends that bring irrelevant views — every post is planned to build trust with your actual buyers.",
      },
      {
        title: "Consistent brand voice",
        description:
          "Your captions, carousels and short videos sound cohesive and human, making your business recognisable in a crowded feed.",
      },
      {
        title: "Organic + paid synergy",
        description:
          "When a reel or post performs well organically, we can immediately turn that angle into a high-performing paid ad.",
      },
      {
        title: "Practical, repeatable calendars",
        description:
          "You get an organised monthly plan with clear hooks and deliverables so content creation stays stress-free.",
      },
    ],
    faqs: [
      {
        question: "Which social media platforms do you manage?",
        answer:
          "I focus primarily on Instagram, Facebook and LinkedIn, depending on whether your customers are local consumers or B2B buyers.",
      },
      {
        question: "How many posts per week do you recommend?",
        answer:
          "Consistency beats volume. For most small and growing businesses, three to four well-planned posts or reels per week is a sustainable, effective pace.",
      },
      {
        question: "Do you write the captions and reel scripts?",
        answer:
          "Yes. I handle content ideas, reel hooks, scripts, carousel copy and captions tailored to your audience.",
      },
      {
        question: "Who shoots the videos or photos?",
        answer:
          "If you are shooting in-house, I give you simple shot lists and framing guidance so your team can record quickly. I can also coordinate with your designer or editor.",
      },
      {
        question: "Can social media actually bring enquiries, not just likes?",
        answer:
          "Yes, when your bio, pinned posts, content pillars and call-to-actions guide profile visitors toward DMing, WhatsApp or your website.",
      },
      {
        question: "How long does organic social growth take?",
        answer:
          "You'll notice cleaner positioning and engagement within the first month, while compounding reach and inbound enquiries typically build over three to six months.",
      },
      {
        question: "Do you handle profile optimisation too?",
        answer:
          "Yes. Fixing your bio, profile photo, link-in-bio and story highlights is part of the first week.",
      },
      {
        question: "Will I approve the content calendar before posting?",
        answer:
          "Always. You review the monthly plan and captions in advance so nothing goes live without your sign-off.",
      },
      {
        question: "Can you combine social media management with Meta Ads?",
        answer:
          "Yes. Running organic content and paid ads together is one of the fastest ways to test creative angles and grow warm audiences.",
      },
      {
        question: "Do you work with businesses in Malappuram?",
        answer:
          "Yes. I work closely with local businesses in Malappuram as well as brands across Kerala and remotely.",
      },
    ],
  },
  "content-marketing": {
    seoTitle:
      "Content Marketing — Best Content Marketer in Malappuram",
    seoDescription:
      "Work with the Best Content Marketer in Malappuram. Search-led articles, guides and content systems that answer buyer questions and earn trust.",
    keywordLead: "Best Content Marketer in Malappuram",
    whyHeading: "Why You Should Choose Me as your Content Marketer",
    howIWork: [
      {
        step: "01",
        title: "Buyer Question & Keyword Research",
        description:
          "I find the exact questions your customers search on Google and ask before buying, so every piece has a clear purpose.",
      },
      {
        step: "02",
        title: "Topic Plan & Content Briefs",
        description:
          "We prioritise high-intent topics — comparisons, how-to guides and service explainers — over generic filler blogs.",
      },
      {
        step: "03",
        title: "Clear, Human Writing",
        description:
          "I write structured, easy-to-read articles and landing content without corporate fluff or robotic phrasing.",
      },
      {
        step: "04",
        title: "Internal Linking & Distribution",
        description:
          "Each piece links naturally to your core services and gets repurposed into social posts and email touchpoints.",
      },
    ],
    whyChooseMe: [
      {
        title: "Search intent + real buyer voice",
        description:
          "I balance Google SEO structure with plain, persuasive writing that real business owners and buyers actually enjoy reading.",
      },
      {
        title: "Zero generic filler",
        description:
          "Every article or guide is built around your specific services, local market and customer objections.",
      },
      {
        title: "Connected to your funnel",
        description:
          "Content doesn't sit in isolation — it supports your service pages, email follow-ups and social media calendar.",
      },
      {
        title: "Long-term compounding value",
        description:
          "Well-structured articles keep bringing qualified search traffic and enquiries long after they are published.",
      },
    ],
    faqs: [
      {
        question: "What types of content do you create?",
        answer:
          "I write SEO blog posts, service-page copy, buyer guides, comparison articles, case study summaries and email/social repurposing copy.",
      },
      {
        question: "How is content marketing different from social media posting?",
        answer:
          "Social posts capture short-term attention in feeds, while content marketing builds searchable, long-form resources on your website that answer deeper buyer questions.",
      },
      {
        question: "Will the articles be optimised for Google SEO?",
        answer:
          "Yes. Every article is structured around a real search topic with clean headings, natural keyword placement, internal links and meta descriptions.",
      },
      {
        question: "How many articles should a business publish each month?",
        answer:
          "Two to four thorough, well-researched pieces per month is far better than publishing ten shallow posts.",
      },
      {
        question: "How do you learn about my industry before writing?",
        answer:
          "I start with a short discovery call, review your existing materials and customer FAQs, and research what your target audience is searching.",
      },
      {
        question: "How long does content marketing take to bring organic traffic?",
        answer:
          "Search-led content usually starts gaining traction in two to three months and compounds steadily over six months and beyond.",
      },
      {
        question: "Can you refresh or rewrite my existing blog posts?",
        answer:
          "Yes. Updating old or thin articles with better structure, fresh examples and clearer calls to action often brings quick wins.",
      },
      {
        question: "Can each blog post be repurposed for Instagram or LinkedIn?",
        answer:
          "Yes. One strong article can easily be turned into carousels, short video talking points and newsletter sections.",
      },
      {
        question: "Do I own all the articles and copy you write?",
        answer:
          "Yes, 100%. Everything published on your site belongs to your business.",
      },
      {
        question: "Do you offer content marketing for businesses in Malappuram?",
        answer:
          "Yes. I work with businesses in Malappuram, across Kerala and remotely with clients elsewhere.",
      },
    ],
  },
};
