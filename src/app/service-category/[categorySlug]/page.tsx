import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage, serviceDetailMetadata } from "@/app/components/ServiceDetailPage";
import { categories, categoryPath, getCategoryBySlug } from "@/lib/categories";

type CategoryPageProps = {
  params: Promise<{ categorySlug: string }>;
  searchParams: Promise<{ from?: string | string[] }>;
};

export function generateStaticParams() {
  return categories.map((category) => ({ categorySlug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  if (!getCategoryBySlug(categorySlug)) return { title: "Page not found" };
  return serviceDetailMetadata(categorySlug, categoryPath(categorySlug), "category");
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { categorySlug } = await params;
  if (!getCategoryBySlug(categorySlug)) notFound();

  return (
    <ServiceDetailPage slug={categorySlug} variant="category" searchParams={searchParams} />
  );
}
