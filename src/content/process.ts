import type { ProcessStep } from "./schemas";

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Account Audit",
    description:
      "We conduct a deep analysis of your current account health. We find the technical issues holding your business back.",
    timeframe: "Week 1",
    deliverables: [
      "Account health report",
      "Suppressed & stranded listings",
      "Ad spend leak map",
    ],
  },
  {
    number: "02",
    title: "Strategy Setup",
    description:
      "We develop a data-driven strategy tailored to your business goals. This includes keyword research, advanced SEO mapping, and a tailored growth roadmap.",
    timeframe: "Week 2",
    deliverables: [
      "Keyword & SEO map",
      "Channel & budget plan",
      "90-day growth roadmap",
    ],
  },
  {
    number: "03",
    title: "Creative Refresh",
    description:
      "We refine your brand's visual and written identity. Your products will stand out from the competition instantly.",
    timeframe: "Weeks 3–4",
    deliverables: [
      "A+ content & imagery",
      "Conversion-led copy",
      "Brand store refresh",
    ],
  },
  {
    number: "04",
    title: "Daily Management",
    description:
      "We handle the daily complexities of your e-commerce store. From inventory monitoring to ad tweaks, we manage it all daily.",
    timeframe: "Ongoing",
    deliverables: [
      "Inventory monitoring",
      "Daily bid & ad tweaks",
      "Weekly performance report",
    ],
  },
  {
    number: "05",
    title: "Scaling Phase",
    description:
      "Once we see success, we double down. We leverage proven data to launch your products into new marketplaces and audiences.",
    timeframe: "Month 3+",
    deliverables: [
      "New marketplace launches",
      "Audience expansion",
      "Catalog growth",
    ],
  },
];
