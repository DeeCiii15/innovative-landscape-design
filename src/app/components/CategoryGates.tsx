import Image from "next/image";
import Link from "next/link";
import { categories, categoryPath, landscaperServiceLinks } from "@/lib/categories";
import { getServiceBySlug } from "@/lib/servicesData";

export function CategoryGates() {
  const services = landscaperServiceLinks.flatMap((link) => {
    const service = getServiceBySlug(link.slug);
    return service ? [{ ...link, name: service.name }] : [];
  });

  return (
    <section id="services" className="category-gates" aria-labelledby="services-heading">
      <div className="container-main">
        <h2 id="services-heading" className="heading-section category-gates__heading">
          Landscaper services
        </h2>
        <ul className="category-gates__services">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                className="category-gates__card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2"
              >
                <span className="category-gates__card-media">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                    className="category-gates__card-image object-cover"
                  />
                </span>
                <span className="category-gates__card-copy">
                  <h3 className="category-gates__service-name">{service.name}</h3>
                  <span className="category-gates__service-detail">{service.detail}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="heading-section category-gates__also">Other services</p>
        <ul className="portfolio-index__grid category-gates__grid">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={categoryPath(category.slug)}
                className="project-tile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2"
              >
                <Image
                  src={category.gateImage}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="project-tile__image object-cover"
                />
                <h2 className="project-tile__name">{category.name}</h2>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
