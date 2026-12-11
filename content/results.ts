export interface MetricCardItem {
  id: string;
  value: string;
  label: string;
  context: string;
  beforeLabel: string;
  afterLabel: string;
  isIllustrative?: boolean;
  sparkline: number[];
}

export interface CaseStudyItem {
  id: string;
  client: string;
  channel: string;
  headline: string;
  beforeMetric: string;
  afterMetric: string;
  summary: string;
  isEditable?: boolean;
}

export const RESULTS_SECTION = {
  eyebrow: "Performance Results",
  heading: "The Work So Far",
  subcopy:
    "Anyone can pay to be seen. The hard part is being seen by people who might actually buy.",
  illustrativeNote:
    "Sample figures below are marked illustrative and can be swapped directly in content/results.ts as verified campaign data is added.",
  metrics: [
    {
      id: "metric-1",
      value: "14%",
      label: "Reduction in Cost Per Lead (CPL)",
      context:
        "Improved campaign targeting and budget optimisation to bring down lead acquisition costs.",
      beforeLabel: "Before: Baseline CPL",
      afterLabel: "After: 14% lower (Illustrative)",
      isIllustrative: true,
      sparkline: [26, 30, 34, 42, 50, 58, 66, 74],
    },
    {
      id: "metric-2",
      value: "12%",
      label: "Improvement in Click-Through Rate (CTR)",
      context:
        "Tested ad creatives and messaging to improve audience engagement and clicks.",
      beforeLabel: "Before: Baseline CTR",
      afterLabel: "After: 12% higher (Illustrative)",
      isIllustrative: true,
      sparkline: [22, 26, 33, 38, 46, 54, 62, 70],
    },
    {
      id: "metric-3",
      value: "18%",
      label: "Increase in Landing Page Conversions",
      context:
        "Focused on landing page improvements and a smoother conversion journey.",
      beforeLabel: "Before: Baseline CVR",
      afterLabel: "After: 18% lift (Illustrative)",
      isIllustrative: true,
      sparkline: [20, 25, 31, 40, 49, 58, 68, 78],
    },
  ] satisfies MetricCardItem[],
  caseStudies: [
    {
      id: "case-1",
      client: "Illustrative Sample",
      channel: "Meta & Google Ads + Landing Page",
      headline: "Tighter audience targeting and cleaner lead-form flow",
      beforeMetric: "Broad targeting, unsegmented ad sets",
      afterMetric: "Focused audiences + dedicated landing page",
      summary:
        "Restructured ad sets around high-intent audiences, refreshed creative hooks weekly and removed extra friction from the enquiry page.",
      isEditable: true,
    },
    {
      id: "case-2",
      client: "Illustrative Sample",
      channel: "Web Development + Technical SEO",
      headline: "Faster mobile pages with clear enquiry paths",
      beforeMetric: "Slow mobile load, buried contact form",
      afterMetric: "Clean mobile layout + structured metadata",
      summary:
        "Rebuilt core service pages for mobile speed, fixed heading and schema structure, and placed clear enquiry steps where visitors expect them.",
      isEditable: true,
    },
    {
      id: "case-3",
      client: "Illustrative Sample",
      channel: "Social Strategy + Content Engine",
      headline: "Consistent content pillars tied to real buyer questions",
      beforeMetric: "Irregular posts, unclear messaging",
      afterMetric: "Steady weekly cadence + reusable ad creatives",
      summary:
        "Set up a practical monthly calendar mixing short videos, carousels and product explainers, then fed top-performing angles back into paid tests.",
      isEditable: true,
    },
  ] satisfies CaseStudyItem[],
} as const;
