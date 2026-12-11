import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaSection } from "@/app/components/CtaSection";
import { HubWorkRow } from "@/app/components/HubWorkRow";
import { InnerPage } from "@/app/components/InnerPage";
import { PageHero } from "@/app/components/PageHero";
import { categoryAsService, getCategoryBySlug, getServiceCategoryLink } from "@/lib/categories";
import { getProjectCover, getProjectGalleryImages, getProjects } from "@/lib/loadProjects";
import { socialTags } from "@/lib/seo";
import { getServiceBySlug, serviceHero, type ServiceDef, type ServiceHighlight, type ServiceSection } from "@/lib/servicesData";
import type { WorkItem } from "@/lib/workData";

type DetailVariant = "service" | "category";

type ServiceDetailProps = {
  slug: string;
  variant: DetailVariant;
  searchParams: Promise<{ from?: string | string[] }>;
};

type ModulePhoto = {
  src: string;
  alt: string;
};

function relatedProjectsHeading(service: ServiceDef): string {
  return `Related ${service.name.toLowerCase()} projects`;
}

function modulePhoto(service: ServiceDef, related: WorkItem[]): ModulePhoto {
  if (service.aboutImage) {
    return { src: service.aboutImage, alt: service.aboutImageAlt ?? service.galleryImageAlt };
  }

  const fallback: ModulePhoto = { src: service.galleryImage, alt: service.galleryImageAlt };

  for (const item of related) {
    const gallery = getProjectGalleryImages(item, service.slug);
    const photos = gallery.length > 0 ? gallery : [getProjectCover(item, service.slug)];
    const photo = photos.find((entry) => entry.src);
    if (photo?.src) return { src: photo.src, alt: photo.alt || item.name };
  }

  return fallback;
}

function resolveDetail(slug: string, variant: DetailVariant) {
  if (variant === "category") {
    const category = getCategoryBySlug(slug);
    return category ? { category, service: categoryAsService(category) } : undefined;
  }

  const service = getServiceBySlug(slug);
  return service ? { category: undefined, service } : undefined;
}

export async function serviceDetailMetadata(slug: string, canonicalPath: string, variant: DetailVariant): Promise<Metadata> {
  const detail = resolveDetail(slug, variant);
  if (!detail) return { title: "Page not found" };

  return {
    title: { absolute: detail.service.metaTitle },
    description: detail.service.metaDescription,
    alternates: { canonical: canonicalPath },
    ...socialTags({
      title: detail.service.metaTitle,
      description: detail.service.metaDescription,
      path: canonicalPath,
      image: { url: detail.service.galleryImage, alt: detail.service.galleryImageAlt },
    }),
  };
}

function IncludeItem({
  title,
  body,
  href,
  linkLabel,
}: {
  title: string;
  body: string;
  href?: string;
  linkLabel?: string;
}) {
  const isExternal = Boolean(href && /^https?:\/\//.test(href));

  return (
    <li>
      <span className="service-module__list-head">
        <span className="service-module__marker" aria-hidden="true" />
        {href && !isExternal && !linkLabel ? (
          <Link
            href={href}
            className="service-module__list-title focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2"
          >
            {title}
          </Link>
        ) : (
          <span className="service-module__list-title">{title}</span>
        )}
      </span>
      <span className="service-module__list-text">{body}</span>
      {href && (isExternal || linkLabel) ? (
        isExternal ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="link-arrow mt-2 inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2"
          >
            {linkLabel ?? "Learn more"}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-4" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7v8" />
            </svg>
          </a>
        ) : (
          <Link
            href={href}
            className="link-arrow mt-2 inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2"
          >
            {linkLabel ?? "Learn more"}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-4" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        )
      ) : null}
    </li>
  );
}

function includeItems(service: ServiceDef): {
  title: string;
  body: string;
  href?: string;
  linkLabel?: string;
}[] {
  const sections = service.sections.map((section: ServiceSection) => ({
    title: section.title,
    body: section.body,
    href: section.href,
  }));
  const highlights = (service.highlights ?? []).map((highlight: ServiceHighlight) => ({
    title: highlight.heading,
    body: highlight.body,
    href: highlight.linkHref,
    linkLabel: highlight.linkLabel,
  }));
  return [...sections, ...highlights];
}

function withHubFrom(href: string | undefined, fromHubId?: string): string | undefined {
  if (!href || !fromHubId || !href.startsWith("/services/")) return href;
  const [path, hash] = href.split("#");
  const url = new URL(path, "https://ildsc.com");
  url.searchParams.set("from", fromHubId);
  return `${url.pathname}${url.search}${hash ? `#${hash}` : ""}`;
}

export async function ServiceDetailPage({ slug, variant, searchParams }: ServiceDetailProps) {
  const { from } = await searchParams;
  const detail = resolveDetail(slug, variant);
  if (!detail) notFound();

  const { category, service } = detail;
  const matchSlugs = new Set(
    category ? [category.slug, ...category.pages.map((page) => page.slug)] : [service.slug],
  );
  const taggedWork = getProjects().filter((item) => item.serviceSlugs.some((itemSlug) => matchSlugs.has(itemSlug)));
  const relatedWork = taggedWork.length > 0 ? taggedWork : getProjects();
  const photo = modulePhoto(service, taggedWork);
  const included = includeItems(service);
  const hubLink = category
    ? { href: "/#services", label: "All services" }
    : getServiceCategoryLink(service.slug, from);
  const fromHubId = typeof from === "string" ? from : from?.[0];
  const hero = serviceHero(service);
  const scrollPhoto = service.slug === "landscape-lighting";
  const moduleMedia = (
    <div className="service-module__media relative">
      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 900px) 44vw, 100vw" className="object-cover" />
    </div>
  );

  return (
    <InnerPage
      hero={
        <PageHero
          title={category?.heroTitle ?? service.name}
          withPlace
          image={hero.src}
          imageAlt={hero.alt}
        />
      }
    >
      <section className={scrollPhoto ? "service-module service-module--scroll-photo" : "service-module"}>
        <div className="container-main">
          <div className="service-module__grid">
            <div className="service-module__copy">
              <h2 className="heading-section service-module__heading">{service.name}</h2>
              <p className="lead service-module__body">{service.body}</p>
              {service.benefits ? <p className="lead service-module__body">{service.benefits}</p> : null}

              {included.length > 0 ? (
                <div className="service-module__includes">
                  <h3 className="service-module__includes-heading">{service.includesHeading ?? "What's included"}</h3>
                  <ul className="service-module__list">
                    {included.map((item) => (
                      <IncludeItem
                        key={item.title}
                        title={item.title}
                        href={withHubFrom(item.href, fromHubId)}
                        body={item.body}
                        linkLabel={item.linkLabel}
                      />
                    ))}
                  </ul>
                </div>
              ) : null}

              <nav className="service-module__hubs" aria-label="Other services">
                <Link
                  href={hubLink.href}
                  className="link-arrow service-module__hub-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2"
                >
                  {hubLink.label}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-4" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </nav>
            </div>

            {scrollPhoto ? <div className="service-module__media-frame">{moduleMedia}</div> : moduleMedia}
          </div>
        </div>
      </section>

      {relatedWork.length > 0 ? (
        <HubWorkRow
          items={relatedWork}
          heading={category ? "Related projects" : taggedWork.length > 0 ? relatedProjectsHeading(service) : "Projects we're proud of"}
          serviceSlug={!category && taggedWork.length > 0 ? service.slug : undefined}
        />
      ) : null}

      <CtaSection headline={service.ctaHeadline} />
    </InnerPage>
  );
}
