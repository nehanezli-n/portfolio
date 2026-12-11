import type { Metadata } from "next";
import { SERVICES_SECTION } from "@/content/services";
import { SERVICE_DETAILS } from "@/content/service-details";
import { ServiceDetailTemplate } from "@/components/sections/ServiceDetailTemplate";

const service = SERVICES_SECTION.items[0];
const detail = SERVICE_DETAILS[service.slug];

export const metadata: Metadata = {
  title: detail.seoTitle,
  description: detail.seoDescription,
};

export default function PerformanceMarketingPage() {
  return <ServiceDetailTemplate service={service} />;
}
