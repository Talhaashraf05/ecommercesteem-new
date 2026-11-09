import { pageMetadata } from "@/lib/seo";
import { ServicesView } from "@/views/services";

export const metadata = pageMetadata({ title: "Services", description: "Amazon management, Amazon PPC, and listings & A+ content for e-commerce brands.", path: "/services" });

export default function Page() {
  return <ServicesView />;
}
