import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage, serviceDetailMetadata } from "@/app/components/ServiceDetailPage";
import { getServiceBySlug, serviceSlugs } from "@/lib/servicesData";

type ServicePageProps = {
  params: Promise<{ serviceSlug: string }>;
  searchParams: Promise<{ from?: string | string[] }>;
};

export function generateStaticParams() {
  return serviceSlugs.map((serviceSlug) => ({ serviceSlug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { serviceSlug } = await params;
  if (!getServiceBySlug(serviceSlug)) return { title: "Page not found" };
  return serviceDetailMetadata(serviceSlug, `/services/${serviceSlug}`, "service");
}

export default async function ServicePage({ params, searchParams }: ServicePageProps) {
  const { serviceSlug } = await params;
  if (!getServiceBySlug(serviceSlug)) notFound();

  return (
    <ServiceDetailPage slug={serviceSlug} variant="service" searchParams={searchParams} />
  );
}
