import { projectImages, siteImages } from "./siteImages";
import {
  getServiceBySlug,
  SERVICE_HIGHLIGHTS,
  type ServiceDef,
  type ServiceHighlight,
} from "./servicesData";

export type CategoryPageLink = {
  slug: string;
  body: string;
};

export type CategoryTopic = {
  title: string;
  body: string;
  href?: string;
};

export type CategoryDef = {
  slug: string;
  name: string;
  /** Words before “in Florence, SC” in the page H1. */
  heroTitle: string;
  navLabel: string;
  navBlurb: string;
  backLabel: string;
  headline: string;
  headlineAccent: string;
  body: string;
  benefits: string;
  ctaHeadline: string;
  metaTitle: string;
  metaDescription: string;
  galleryImage: string;
  galleryImageAlt: string;
  heroImage: string;
  heroImageAlt: string;
  aboutImage: string;
  aboutImageAlt: string;
  gateImage: string;
  gateImageAlt: string;
  /** Topics covered on this page. These are not links to other pages. */
  sections?: readonly CategoryTopic[];
  includesHeading?: string;
  highlights?: readonly ServiceHighlight[];
  pages: readonly CategoryPageLink[];
};

/** Service pages linked from the homepage, which is the Landscaper page. */
export const landscaperServiceLinks: readonly { slug: string; detail: string; image: string }[] = [
  {
    slug: "drainage-grading",
    detail: "Yard drainage and yard grading",
    image: siteImages.heroFrontYard,
  },
  {
    slug: "landscape-enhancements",
    detail: "Tree landscaping, shrub planting, rock landscaping, flower bed installation, and landscape bed edging",
    image: siteImages.coitFlagstoneGarden,
  },
  {
    slug: "hardscapes",
    detail:
      "Hardscaping, stone landscaping, outdoor step construction, retaining walls, seating wall construction, and fire pit installation",
    image: siteImages.services.hardscapesCover,
  },
  {
    slug: "sod-installation",
    detail: "Lawn replacement and sod installation",
    image: siteImages.coitSunroomLawn,
  },
  {
    slug: "outdoor-kitchens",
    detail: "Outdoor kitchen construction",
    image: projectImages.manorGazebo,
  },
  {
    slug: "water-features",
    detail: "Pond installation, waterfall installation, and outdoor water feature design",
    image: siteImages.services.waterFeaturesCover,
  },
  {
    slug: "total-landscape-maintenance",
    detail: "Landscaping maintenance",
    image: siteImages.coitLawnFramed,
  },
  {
    slug: "commercial-landscaping",
    detail: "Commercial landscaping",
    image: projectImages.churchCommercialAerial,
  },
];

export const categories: readonly CategoryDef[] = [
  {
    slug: "lawn-care-services",
    name: "Lawn care services",
    heroTitle: "Lawn care",
    navLabel: "Lawn care services",
    navBlurb: "Mowing, treatments, cleanup, mulch, and grass painting.",
    backLabel: "See other lawn care services",
    headline: "Care for",
    headlineAccent: "the lawn",
    body: "Lawn care keeps the turf and the edges around it in shape: mowing, fertilization, weed control, grass painting for dormant turf, spring and fall cleanup, mulch, pine straw, shrub trimming, and seasonal color. Commercial lawn maintenance is its own page for businesses and HOAs. Most lawns here are centipede, Bermuda, or Zoysia, and they do not want the same height or the same feed.",
    benefits:
      "Centipede burns if you scalp it in July or push a heavy summer fertilizer. Bermuda can be cut shorter and wants more feed. Zoysia sits between them. We set the mowing and the treatments to the grass in that yard. When those lawns go dormant and turn tan, grass painting colors the blades until they grow again. Cleanup and mulch can sit alongside mowing, or stand on their own.",
    ctaHeadline: "Need a lawn care schedule?",
    metaTitle: "Lawn Care in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Lawn care in Florence, SC: mowing, weed control, fertilization, grass painting, cleanup, mulch, and commercial lawn maintenance.",
    galleryImage: siteImages.coitLawnHero,
    galleryImageAlt: "A striped lawn with planting beds and a crepe myrtle",
    heroImage: siteImages.coitLawnAxis,
    heroImageAlt: "A striped lawn looking toward a white porch",
    aboutImage: siteImages.coitSunroomLawn,
    aboutImageAlt: "A striped lawn after turf work, with planting beds and a white sunroom",
    gateImage: siteImages.coitLawnHero,
    gateImageAlt: "A striped lawn with planting beds and a crepe myrtle",
    sections: [
      {
        title: "Total landscape maintenance",
        body: "One plan for the whole property when mowing, beds, pruning, cleanup, and seasonal color should run together.",
        href: "/services/total-landscape-maintenance",
      },
    ],
    pages: [
      {
        slug: "lawn-maintenance",
        body: "Lawn mowing and maintenance: mow, edge, trim, and blow on a set schedule.",
      },
      {
        slug: "seasonal-cleanup",
        body: "Yard cleanup for spring and fall, including leaf removal, cutback, and bed cleaning.",
      },
      {
        slug: "turf-care",
        body: "Weed control and lawn fertilization between mows.",
      },
      {
        slug: "grass-painting",
        body: "Turf colorant on dormant centipede, Bermuda, and Zoysia so the lawn stays green through winter.",
      },
      {
        slug: "mulch-and-pine-straw",
        body: "Mulching and pine straw installation, with beds measured, edges redefined, and the surrounding lawn cleaned.",
      },
      {
        slug: "commercial-landscape-maintenance",
        body: "Commercial lawn maintenance for businesses, HOAs, and other managed turf.",
      },
      {
        slug: "pruning-and-cleanup",
        body: "Shrub trimming, with selective cuts and the debris hauled off.",
      },
      {
        slug: "seasonal-color",
        body: "Seasonal color in the beds, changed through the year.",
      },
    ],
  },
  {
    slug: "landscape-design",
    name: "Landscape design services",
    heroTitle: "Landscape design",
    navLabel: "Landscape design services",
    navBlurb: "A custom plan for the yard, plus patio, wall, step, and water feature design.",
    backLabel: "See other landscape design services",
    headline: "Design the yard",
    headlineAccent: "before it is built",
    body: "Landscape design is the plan before the build. We walk the property, whether it is a lot on Forest Lake or a smaller yard. We look at the grade, the sun, and how you use the yard, and we draw the plan in 2D and 3D. The plan shows the sod, the flower beds, the sprinkler system, and the walks and outdoor rooms as one design. Garden design, yard designs, and a full custom landscape design are that same visit. Patio design, retaining wall design, and outdoor step construction are part of the hardscape page. Outdoor water feature design is part of the water features page. The install is a separate service once the plan is set.",
    benefits:
      "You can see the yard before anything is torn out. The plan shows what stays, what changes, and how patios, beds, and lawn fit together, so the build that follows is one job instead of a string of guesses.",
    ctaHeadline: "Want a plan before the build?",
    metaTitle: "Landscape Design in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Landscape design in Florence, SC: custom landscape design, yard designs, patio design, retaining wall design, outdoor step construction, and outdoor water feature design.",
    galleryImage: siteImages.gardenEstate,
    galleryImageAlt: "A finished garden with palms, a brick walk, and seasonal color",
    heroImage: siteImages.gardenEstate,
    heroImageAlt: "A finished garden with palms, a brick walk, and seasonal color",
    aboutImage: siteImages.coitFlagstoneGarden,
    aboutImageAlt: "A flagstone path through a planted garden with trees and flowering beds",
    gateImage: siteImages.gardenEstate,
    gateImageAlt: "A finished garden with palms, a brick walk, and seasonal color",
    includesHeading: "What's included",
    highlights: [SERVICE_HIGHLIGHTS.suppliers],
    sections: [
      {
        title: "Garden design",
        body: "Garden design places beds, planting, and the edge against the house and the lawn. It is the planted part of the plan, drawn for this site rather than filled in after the hardscape is already built.",
      },
      {
        title: "Yard designs",
        body: "Yard designs lay out the whole property: lawn, beds, how you walk through it, and the places you sit. The drawing is how the yard works, not a single bed in isolation.",
      },
      {
        title: "Custom landscape design",
        body: "Custom landscape design is that 2D and 3D plan drawn for this property. It covers the sod, the flower beds, the sprinkler system, the garden, the yard, and the outdoor rooms you want built, and it is what the install is priced from.",
      },
    ],
    pages: [
      {
        slug: "hardscapes",
        body: "Patio design, retaining wall design, and outdoor step construction, planned before the build.",
      },
      {
        slug: "water-features",
        body: "Outdoor water feature design, planned with the rest of the yard. Pond installation and waterfall installation are the same build.",
      },
    ],
  },
  {
    slug: "landscape-lighting",
    name: "Landscape lighting services",
    heroTitle: "Landscape lighting",
    navLabel: "Landscape lighting services",
    navBlurb: "Design and installation for paths, trees, the house, and patios.",
    backLabel: "See other landscape lighting services",
    headline: "The yard",
    headlineAccent: "after dark",
    body: "Landscape lighting covers landscape lighting design and landscape lighting installation. Near Francis Marion University, we plan how the front of the house and the walk should look after dark. The work is low voltage outdoor lighting: pathway lighting, tree and house up lighting, and patio lighting. We are certified CAST installers. CAST is the system that lights the trees, the walk, and the house after dark, all year. Fixtures are aimed so the light shows the landscape instead of washing the windows.",
    benefits:
      "The property is safer to walk at night, easier to welcome guests, and more useful after sunset. Shorter days are when that matters. A permanent system is what you use after dark through the holidays, without the glare of generic flood lights.",
    ctaHeadline: "Want the landscape to work after dark?",
    metaTitle: "Landscape Lighting in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Landscape lighting in Florence, SC: landscape lighting design, low voltage outdoor lighting, pathway lighting, tree and house up lighting, and patio lighting.",
    galleryImage: siteImages.services.lightingHero,
    galleryImageAlt: "A brick home at night with landscape lighting on the lawn, entry, and trees",
    heroImage: siteImages.services.lightingHero,
    heroImageAlt: "A brick home at night with landscape lighting on the lawn, entry, and trees",
    aboutImage: siteImages.services.lightingNight,
    aboutImageAlt: "Uplighted trees and a lit water feature in a courtyard after dark",
    gateImage: siteImages.services.lightingHero,
    gateImageAlt: "A brick home at night with landscape lighting on the lawn, entry, and trees",
    highlights: [SERVICE_HIGHLIGHTS.castLighting],
    sections: [
      {
        title: "Pathway lighting",
        body: "Pathway lighting marks the walk and the entrance so people can move through the yard after dark. We set the fixtures in the bed or along the edge, low enough to light the path without lighting the windows. Evenings in Florence stay warm into fall, so a lit walk gets used, including through the holidays.",
      },
      {
        title: "Tree and house up lighting",
        body: "Tree and house up lighting aims light up a trunk, a canopy, or the front of the house. The fixture belongs in the bed, hidden, not in the middle of the lawn. On a brick front we set the distance so the light shows the entry and the trees, and does not wash into the bedrooms.",
      },
      {
        title: "Low voltage outdoor lighting",
        body: "Low voltage outdoor lighting is the system we install: a transformer, wire, and fixtures sized for the yard. It is not a set of plug-in flood lights. We run the wire with the planting and the walks, then aim the fixtures after dark so the light falls on the house, the trees, and the path.",
      },
      {
        title: "Patio lighting",
        body: "Patio lighting covers the place you sit, including an outdoor kitchen when one is there. The light should fall on the seating and the work surface, not glare across the yard. We aim it from the places you actually stand, once the sun is down.",
      },
    ],
    pages: [],
  },
  {
    slug: "sprinkler-systems",
    name: "Sprinkler system services",
    heroTitle: "Sprinkler systems",
    navLabel: "Sprinkler system services",
    navBlurb: "Installation, drip, smart controllers, and repair.",
    backLabel: "See other sprinkler services",
    headline: "Water for",
    headlineAccent: "the landscape",
    body: "Irrigation and sprinkler systems cover sprinkler system installation, drip irrigation installation, smart irrigation controller installation, and repair of a system already in the ground. The layout follows the lawn, the beds, the water source, and how the property dries out in summer. Sun and shade in the same yard do not get the same amount of water.",
    benefits:
      "Even coverage keeps new planting and turf alive through the heat, protects the investment in the landscape, and cuts down on dry spots, runoff, and overwatering. A system matched to the site is easier to live with than a one-zone timer fighting the whole yard.",
    ctaHeadline: "Want watering that matches the landscape?",
    metaTitle: "Irrigation and Sprinkler Systems in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Irrigation and sprinkler systems in Florence, SC: sprinkler system installation, drip irrigation installation, smart irrigation controller installation, and repair.",
    galleryImage: siteImages.coitDripUrn,
    galleryImageAlt: "Drip irrigation in a stone planter with pots and seasonal plantings",
    heroImage: siteImages.coitDripUrn,
    heroImageAlt: "Drip irrigation in a stone planter with pots and seasonal plantings",
    aboutImage: siteImages.coitDripUrn,
    aboutImageAlt: "Drip lines watering plantings in a raised stone bed",
    gateImage: siteImages.coitDripUrn,
    gateImageAlt: "Drip irrigation in a stone planter with pots and seasonal plantings",
    includesHeading: "What's included",
    highlights: [SERVICE_HIGHLIGHTS.smartIrrigation],
    sections: [
      {
        title: "Sprinkler system installation",
        body: "Sprinkler system installation starts with the lawn, the beds, and the water source. We split the zones so the sun and the shade are not on the same minutes, then install the heads, valves, and pipe. We run the system before we leave so the coverage is even.",
      },
      {
        title: "Drip irrigation installation",
        body: "Drip irrigation installation waters shrubs, beds, and pots without soaking the leaves. We run the lines where the plants are, not across the lawn. New beds fail here when the spray heads miss them and the drip was never added.",
      },
      {
        title: "Smart irrigation controller installation",
        body: "Smart irrigation controller installation uses Orbit B-hyve. The controller watches the weather live, so a Pee Dee storm skips a cycle. We can change the schedule from the office after the system is in, so the sod, the plants, and the trees get water when the week is dry. A timer on the garage wall does not know it rained.",
      },
      {
        title: "Repair and maintenance",
        body: "Irrigation repair covers heads, valves, leaks, and controllers on a system that is already in the ground. We find the fault, repair it, and test coverage so the yard is watering evenly again.",
      },
    ],
    pages: [],
  },
];

export function getCategoryBySlug(slug: string): CategoryDef | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getCategoriesForService(serviceSlug: string): CategoryDef[] {
  return categories.filter((category) => category.pages.some((page) => page.slug === serviceSlug));
}

export function categoryPath(slug: string): string {
  return `/service-category/${slug}`;
}

export function servicePathFromCategory(serviceSlug: string, categorySlug: string): string {
  return `/services/${serviceSlug}?from=${encodeURIComponent(categorySlug)}`;
}

/** One category link from a service page. Uses the category the visitor came from when it applies. */
export function getServiceCategoryLink(
  serviceSlug: string,
  from?: string | string[],
): { href: string; label: string } {
  const requested = Array.isArray(from) ? from[0] : from;
  const matches = getCategoriesForService(serviceSlug);
  const fromCategory = matches.find((item) => item.slug === requested);
  if (fromCategory) return { href: categoryPath(fromCategory.slug), label: fromCategory.backLabel };
  if (landscaperServiceLinks.some((link) => link.slug === serviceSlug)) {
    return { href: "/#services", label: "Landscaper services" };
  }
  const category = matches[0];
  if (!category) return { href: "/#services", label: "All services" };
  return { href: categoryPath(category.slug), label: category.backLabel };
}

export function categoryAsService(category: CategoryDef): ServiceDef {
  return {
    slug: category.slug,
    legacyId: category.slug,
    name: category.name,
    navLabel: category.navLabel,
    inNav: false,
    family: "construction",
    workCategory: category.slug,
    eyebrow: "Florence, SC",
    headline: category.headline,
    headlineAccent: category.headlineAccent,
    intro: category.body,
    body: category.body,
    benefits: category.benefits,
    sections: [
      ...(category.sections ?? []).map((section) => ({
        title: section.title,
        body: section.body,
        href: section.href,
      })),
      ...category.pages.map((page) => {
        const service = getServiceBySlug(page.slug);
        return {
          title: service?.name ?? page.slug,
          body: page.body,
          href: servicePathFromCategory(page.slug, category.slug),
        };
      }),
    ],
    includesHeading: category.includesHeading ?? "Services",
    highlights: category.highlights,
    bullets: [],
    tagline: category.navBlurb,
    ctaHeadline: category.ctaHeadline,
    ctaButton: "Request a free estimate",
    metaTitle: category.metaTitle,
    metaDescription: category.metaDescription,
    galleryImage: category.galleryImage,
    galleryImageAlt: category.galleryImageAlt,
    heroImage: category.heroImage,
    heroImageAlt: category.heroImageAlt,
    aboutImage: category.aboutImage,
    aboutImageAlt: category.aboutImageAlt,
    icon: "landscaping",
  };
}
