export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
  confirm?: boolean;
}

export const FAQ_SECTION = {
  eyebrow: "FAQ",
  heading: "Got Questions? Let's Clear Things Up",
  items: [
    {
      id: "faq-1",
      number: "01",
      question: "What does working with you look like?",
      answer:
        "We start with a short call and a quick audit. Then you get a clear plan, a timeline and a single point of contact: me. No hand-offs to juniors.",
    },
    {
      id: "faq-2",
      number: "02",
      question: "Can I hire you for just one service?",
      answer:
        "Yes. Ads, a website or social can each be a standalone project. They work best together, but you don't have to buy the bundle.",
    },
    {
      id: "faq-3",
      number: "03",
      question: "How soon will I see results?",
      answer:
        "Paid campaigns usually show early signals within a few weeks. SEO and content take months to compound. I don't promise overnight wins, and I'll tell you what's realistic for your market.",
    },
    {
      id: "faq-4",
      number: "04",
      question: "How do you use AI in your work?",
      answer:
        "For research, audience analysis, drafting variations and reporting. Strategy, brand voice and final creative decisions stay human.",
    },
    {
      id: "faq-5",
      number: "05",
      question: "What budget do I need for ads?",
      answer:
        "It depends on your goal and your market. We set a test budget large enough to give usable data, then adjust based on what it shows.",
    },
    {
      id: "faq-6",
      number: "06",
      question: "How will I know it's working?",
      answer:
        "You get regular reports in plain language: what we spent, what it brought in, and what we're changing next.",
    },
    {
      id: "faq-7",
      number: "07",
      question: "Do you work with businesses outside my city?",
      answer:
        "[CONFIRM] Yes, projects run remotely over calls and shared dashboards.",
      confirm: true,
    },
  ] satisfies FaqItem[],
} as const;

export function buildFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_SECTION.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.replace(/^\[CONFIRM\]\s*/, ""),
      },
    })),
  };
}
