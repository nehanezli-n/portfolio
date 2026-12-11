export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  collaboration: string;
  initials: string;
  isDraft?: boolean;
}

export const TESTIMONIALS_SECTION = {
  eyebrow: "Testimonials",
  heading: "A Few Words From People I've Worked With",
  draftNote: "Drafts below are prepared for each collaborator's review and final approval.",
  rowOne: [
    {
      id: "t-1",
      quote:
        "Neha kept our paid campaigns structured and transparent. Every weekly review focused on what we spent, what leads came in, and where to adjust next.",
      name: "Ranna",
      role: "Managing Director",
      collaboration: "Performance Marketing",
      initials: "RN",
      isDraft: true,
    },
    {
      id: "t-2",
      quote:
        "From a developer's side, she makes hand-offs easy. She understands tracking, page speed and form behaviour, so ad landing pages went live without back-and-forth delays.",
      name: "Ajnas Ahammed",
      role: "Web Developer",
      collaboration: "Performance Marketing",
      initials: "AA",
      isDraft: true,
    },
    {
      id: "t-3",
      quote:
        "When we collaborated on site builds, Neha paid real attention to clean structure, headings and mobile usability instead of treating SEO as an afterthought.",
      name: "Muhammed Nizar",
      role: "SEO Specialist",
      collaboration: "Web Development",
      initials: "MN",
      isDraft: true,
    },
    {
      id: "t-4",
      quote:
        "What stood out was her calm, practical approach to ad budgets. She explained campaign changes in plain language and never hid behind vanity numbers.",
      name: "Hiba",
      role: "CEO",
      collaboration: "Performance Marketing",
      initials: "HB",
      isDraft: true,
    },
    {
      id: "t-5",
      quote:
        "She gave clear creative briefs for ad visuals. Knowing which hook and format she wanted to test made designing variations much faster.",
      name: "Asla Farveen",
      role: "Graphic Designer",
      collaboration: "Performance Marketing",
      initials: "AF",
      isDraft: true,
    },
  ] satisfies TestimonialItem[],
  rowTwo: [
    {
      id: "t-6",
      quote:
        "Neha helped us bring order to our social calendar. Our posts started sounding consistent, and we finally had a steady rhythm instead of last-minute uploads.",
      name: "Nihal Muhammed",
      role: "Founder",
      collaboration: "Social Media Marketing",
      initials: "NM",
      isDraft: true,
    },
    {
      id: "t-7",
      quote:
        "Writing for a website is easier when the page flow already makes sense. Neha mapped out each section clearly so the copy and layout worked together.",
      name: "Rushda",
      role: "Copywriter",
      collaboration: "Web Development",
      initials: "RS",
      isDraft: true,
    },
    {
      id: "t-8",
      quote:
        "She is methodical with campaign testing. Instead of guessing, she tested audiences and ad copy step by step and shared honest updates every week.",
      name: "Fayiz Moideen",
      role: "Founder",
      collaboration: "Performance Marketing",
      initials: "FM",
      isDraft: true,
    },
    {
      id: "t-9",
      quote:
        "Collaborating on ad content with Neha felt straightforward. She shared what was holding attention in the feed so we could shoot better hooks next time.",
      name: "Hashir",
      role: "Content Creator",
      collaboration: "Performance Marketing",
      initials: "HS",
      isDraft: true,
    },
  ] satisfies TestimonialItem[],
} as const;
