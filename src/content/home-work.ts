/**
 * Home page "Selected work" cards: the client thumbnails (public/images/thumbnails/*.webp).
 * The figures are the ones printed on each thumbnail (unverified). Each links to its case study.
 */
export interface HomeWorkItem {
  slug: string;
  client: string;
  headline: string;
  image: string;
  href: string;
}

export const homeWork: HomeWorkItem[] = [
  { slug: "amrita", client: "Amrita", headline: "-50% TACoS in 25 days", image: "/images/thumbnails/amrita-v2.webp", href: "/work/amrita" },
  { slug: "lorafied", client: "LORAfied", headline: "$21K Launch-day sales", image: "/images/thumbnails/lorafied-v2.webp", href: "/work/lorafied" },
  { slug: "nfinity", client: "Nfinity", headline: "+44.7% Year-over-year sales growth", image: "/images/thumbnails/nfinity-v2.webp", href: "/work/nfinity" },
  { slug: "revival", client: "Revival", headline: "+66% Monthly net profit", image: "/images/thumbnails/revival-v2.webp", href: "/work/revival" },
  { slug: "sturdy-essentials", client: "Sturdy Essentials", headline: "+417% Net profit in three months", image: "/images/thumbnails/sturdy-essentials-v2.webp", href: "/work/sturdy-essentials" },
  { slug: "wondery-outdoors", client: "Wondery Outdoors", headline: "+182% Sales growth in 90 days", image: "/images/thumbnails/wondery-outdoors-v2.webp", href: "/work/wondery-outdoors" },
];
