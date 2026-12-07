import { getService, services } from "@/content";
import type { ServiceGroup } from "@/content/schemas";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

// One card per service: /services/<slug>/opengraph-image (also used for Twitter).

const EYEBROW: Record<ServiceGroup, string> = { amazon: "Amazon services", retention: "Growth services" };

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateImageMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  return [{ id: "card", alt: service ? `${service.name} — EcommerceSteem` : "EcommerceSteem", size, contentType }];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return renderOgImage({ eyebrow: "Services", title: "EcommerceSteem", subtitle: "Amazon growth, done right" });
  return renderOgImage({ eyebrow: EYEBROW[service.group], title: service.name, subtitle: service.tagline, tags: service.tags });
}
