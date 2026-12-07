import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "EcommerceSteem — Amazon growth, done right";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "E-commerce growth agency",
    title: "Amazon growth, done right",
    subtitle: "We run Amazon, email and SEO for online brands — as one growth engine.",
    tags: ["Amazon", "Email Marketing", "SEO"],
  });
}
