import { categories, categoryPath } from "./categories";
import { CAREERS_PATH, WORK_PATH } from "./siteConstants";

export function navLinkClass(isActive: boolean): string {
  return `nav-link ${isActive ? "nav-link--active" : ""} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2`;
}

export function navLinkIsActive(pathname: string, href: string): boolean {
  if (href.startsWith("http://") || href.startsWith("https://")) {
    return false;
  }
  if (href.startsWith("/#")) {
    return pathname === "/";
  }
  if (href === WORK_PATH) {
    return pathname === WORK_PATH || pathname.startsWith(`${WORK_PATH}/`) || pathname.startsWith("/gallery/");
  }
  if (href === CAREERS_PATH) {
    return pathname === CAREERS_PATH || pathname.startsWith(`${CAREERS_PATH}/`);
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export type NavChild = { href: string; label: string; blurb: string };

export type NavLink =
  | { href: string; label: string; children?: undefined; isActive?: undefined }
  | {
      label: string;
      children: readonly NavChild[];
      isActive: (pathname: string) => boolean;
    };

export const navLinks: readonly NavLink[] = [
  { href: "/#about", label: "About" },
  {
    label: "Services",
    isActive: (pathname) =>
      pathname.startsWith("/services/") ||
      pathname === "/services" ||
      pathname.startsWith("/service-category/"),
    children: [
      {
        href: "/#services",
        label: "Landscaper services",
        blurb: "Drainage, hardscapes, sod, kitchens, water features, and commercial work.",
      },
      ...categories.map((category) => ({
        href: categoryPath(category.slug),
        label: category.navLabel,
        blurb: category.navBlurb,
      })),
    ],
  },
  { href: WORK_PATH, label: "Portfolio" },
  { href: CAREERS_PATH, label: "Careers" },
];
