import { notFound } from "next/navigation";
import { JsonLd } from "@/components/common/json-ld";
import { getService, visibleServices } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbLd, serviceLd } from "@/lib/structured-data";
import { ServiceView } from "@/views/service";

export const dynamicParams = false;
export const generateStaticParams = () => visibleServices.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.name,
    description: service.summary,
    path: `/services/${slug}`,
    // Per-service card rendered by ./opengraph-image.tsx
    image: `/services/${slug}/opengraph-image/card`,
    imageAlt: `${service.name} — EcommerceSteem`,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return (
    <>
      <JsonLd data={serviceLd(service)} />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: service.name, path: `/services/${slug}` }])} />
      <ServiceView service={service} />
    </>
  );
}
