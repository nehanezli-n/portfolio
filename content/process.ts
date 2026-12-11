export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  description: string;
}

export const PROCESS_SECTION = {
  eyebrow: "Discovery & Process",
  heading: "My Work Process",
  steps: [
    {
      number: "01",
      phase: "Discovery",
      title: "Listen and audit",
      description:
        "Understand the business, the numbers and what has already been tried.",
    },
    {
      number: "02",
      phase: "Audience",
      title: "Map the audience",
      description:
        "Decide exactly who we're talking to and where they spend attention.",
    },
    {
      number: "03",
      phase: "Strategy",
      title: "Build the plan",
      description:
        "Choose channels, offers and a test budget tied to one clear goal.",
    },
    {
      number: "04",
      phase: "Execution",
      title: "Launch and test",
      description:
        "Ship fast, compare creative and audiences, cut what doesn't work.",
    },
    {
      number: "05",
      phase: "Optimization",
      title: "Measure and refine",
      description:
        "Report in plain language and scale what earns its place.",
    },
  ] satisfies ProcessStep[],
} as const;
