import type { CaseStudy } from "./schemas";

const allCaseStudies: CaseStudy[] = [
  {
    slug: "hulkfit",
    client: "HulkFit",
    category: "Fitness equipment",
    year: "2025",
    services: ["amazon-ppc", "amazon-listings-a-plus"],
    headlineMetric: { value: "+142%", label: "Amazon revenue in 6 months" },
    metrics: [
      { value: "-31%", label: "ACoS" },
      { value: "+58%", label: "Conversion rate" },
      { value: "Top 10", label: "Rank for 12 core keywords" },
    ],
    challenge: "Strong products, but broad campaigns were burning budget on irrelevant searches and listings weren't converting the traffic.",
    approach: [
      "Rebuilt PPC by match type and intent with strict negative keyword control",
      "Rewrote titles and bullets around high-volume buyer terms",
      "Designed A+ content comparing the product line",
    ],
    outcome: "Lower ad costs and higher conversion let HulkFit scale spend profitably into peak season.",
    image: "/images/work/amrita.webp",
    workImage: "/images/work/amrita.webp",
    hoverImage: "/images/thumbnails/amrita.webp",
    verified: false,
  },
  {
    slug: "sinkliners",
    client: "SinkLiners",
    category: "Home & kitchen",
    year: "2024",
    services: ["amazon-account-management", "amazon-listings-a-plus"],
    headlineMetric: { value: "0 → 7-figure", label: "Annualized Amazon run-rate" },
    metrics: [
      { value: "14", label: "ASINs launched" },
      { value: "4.6★", label: "Average rating" },
      { value: "100%", label: "Account health score" },
    ],
    challenge: "A new brand entering a crowded category with no Amazon history.",
    approach: [
      "Product and keyword research to position each launch",
      "Brand Registry, A+ content and Brand Store setup",
      "Launch campaigns and review generation through Amazon Vine",
    ],
    outcome: "SinkLiners built a healthy, growing Amazon business from zero.",
    image: "/images/work/lorafied.webp",
    workImage: "/images/work/lorafied.webp",
    hoverImage: "/images/thumbnails/lorafied.webp",
    verified: false,
  },
  {
    slug: "huskey-parts",
    client: "Huskey Parts",
    category: "Automotive parts",
    year: "2024",
    services: ["seo"],
    headlineMetric: { value: "+210%", label: "Organic traffic" },
    metrics: [
      { value: "1,200+", label: "Product pages optimized" },
    ],
    challenge: "A large parts catalog with thin product pages and weak organic visibility.",
    approach: [
      "Technical SEO fixes and templated product page optimization",
      "Category and fitment pages built around part-number search terms",
      "Product titles enriched with vehicle compatibility",
    ],
    outcome: "More qualified organic traffic across a catalog of 1,200+ product pages.",
    image: "/images/work/nfinity.webp",
    workImage: "/images/work/nfinity.webp",
    hoverImage: "/images/thumbnails/nfinity.webp",
    hidden: true, // SEO is switched off site-wide
    verified: false,
  },
  {
    slug: "revival",
    client: "Revival",
    category: "Health & wellness",
    year: "2025",
    services: ["email-marketing"],
    headlineMetric: { value: "34%", label: "Revenue from email" },
    metrics: [
      { value: "+48%", label: "Repeat purchase rate" },
      { value: "9", label: "Automated flows live" },
    ],
    challenge: "Good first-purchase volume but few customers came back.",
    approach: [
      "Built welcome, browse-abandon, cart-abandon and replenishment flows in Klaviyo",
      "Segmented campaigns by purchase history",
      "Triggered replenishment reminders from purchase timing",
    ],
    outcome: "Retention became a predictable revenue channel.",
    image: "/images/work/revival.webp",
    workImage: "/images/work/revival.webp",
    hoverImage: "/images/thumbnails/revival.webp",
    hidden: true, // email marketing is switched off site-wide
    verified: false,
  },
  {
    slug: "bluestem",
    client: "Bluestem",
    category: "Retail",
    year: "2024",
    services: ["amazon-ppc"],
    headlineMetric: { value: "-38%", label: "Wasted ad spend" },
    metrics: [
      { value: "+71%", label: "Ad-attributed sales" },
      { value: "22%", label: "TACoS" },
    ],
    challenge: "Amazon campaigns carried overlapping keywords and wasted spend.",
    approach: [
      "Audited the account and removed overlapping spend",
      "Restructured Amazon PPC by match type and intent",
      "Weekly performance reporting",
    ],
    outcome: "A tighter Amazon PPC structure with more sales from the same budget.",
    image: "/images/work/sturdy-essentials.webp",
    workImage: "/images/work/sturdy-essentials.webp",
    hoverImage: "/images/thumbnails/sturdy-essentials.webp",
    verified: false,
  },
];

/** Case studies shown on the site — excludes any flagged `hidden`. */
export const caseStudies = allCaseStudies.filter((c) => !c.hidden);

export const getCaseStudy = (slug: string): CaseStudy | undefined => caseStudies.find((c) => c.slug === slug);
