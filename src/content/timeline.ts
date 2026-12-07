import type { TimelineItem } from "./schemas";

// Drafted from the spec; confirm every milestone with the owner before launch.
// `place` + lon/lat are the waypoints for the scroll-driven journey map. Real office
// coordinates are reused where they exist (see src/content/offices.ts); the rest are
// illustrative positions for the route — adjust with the owner.
export const timeline: TimelineItem[] = [
  { year: "2018", title: "Founded", body: "EcommerceSteem starts with a small team and its first e-commerce clients on Upwork.", place: "Lahore, Pakistan", tag: "PAK", lon: 74.36, lat: 31.52, verified: false },
  { year: "2020", title: "Amazon, end to end", body: "First Amazon brands under full account management — PPC, listings and account health.", place: "Dover, United States", tag: "USA", lon: -75.52, lat: 39.16, verified: false },
  { year: "2022", title: "Albania office", body: "A second hub opens in Tiranë.", place: "Tiranë, Albania", tag: "ALB", lon: 19.82, lat: 41.33, verified: false },
  { year: "2023", title: "Lahore grows", body: "The Lahore team expands to serve more Amazon brands.", place: "Lahore, Pakistan", tag: "PAK", lon: 74.36, lat: 31.52, verified: false },
  { year: "2024", title: "Dev Steem LTD", body: "Our UK-registered sister company launches to lead custom web development, software engineering and digital builds.", place: "Suffolk, United Kingdom", tag: "UK", lon: 0.72, lat: 52.33, verified: false },
  { year: "Today", title: "500+ brands", body: "Brands grown across 70+ countries.", place: "70+ countries", lon: 18.8, lat: 39.2, verified: false },
];
