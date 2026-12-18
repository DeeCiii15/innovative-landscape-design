import { projectImages, siteImages } from "./siteImages";

export type ServiceHighlight = {
  heading: string;
  body: string;
  linkLabel?: string;
  linkHref?: string;
};

export type ServiceSection = {
  title: string;
  body: string;
  href?: string;
};

export type ServiceFamily = "construction" | "maintenance";

export const SERVICE_HIGHLIGHTS = {
  eliteTurf: {
    heading: "Elite Turf partnership",
    body: "We have a relationship with Elite Turf that allows our landscape customers access to discounted or preferred pricing on professional lawn applications.",
    linkLabel: "Visit Elite Turf Services",
    linkHref: "https://eliteturfsc.com/",
  },
  smartIrrigation: {
    heading: "Orbit B-hyve controllers",
    body: "We install Orbit B-hyve controllers. They watch the weather live, and we can adjust the watering schedule from the office so the sod, the plants, and the trees get the water they need.",
  },
  castLighting: {
    heading: "Do you install low-voltage CAST lighting?",
    body: "We are certified CAST Landscape Lighting installers and typically install their low-voltage systems for the quality and durability of the fixtures. Wiring, the transformer, and the controls are part of that system.",
  },
  clifRock: {
    heading: "ClifRock certified installer",
    body: "We are a certified ClifRock installer. Panel Masonry is lightweight, fiber-reinforced concrete molded to look like natural stone. We use it for patios, walls, outdoor kitchens, fire features, and water features.",
  },
  suppliers: {
    heading: "Long-term supplier relationships",
    body: "We have approximately 25 years of relationships with local landscape suppliers as well as suppliers throughout much of the Southeast. This gives us access to a broad selection of plants, materials, and specialty products.",
  },
} as const satisfies Record<string, ServiceHighlight>;

export type ServiceDef = {
  slug: string;
  /** Legacy / short id used in older paths */
  legacyId: string;
  name: string;
  navLabel: string;
  /** When false, the page exists and is linked from hubs/footer, not treated as a primary work category. */
  inNav: boolean;
  family: ServiceFamily;
  workCategory: string;
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  body: string;
  /** Second paragraph: why the service matters on the property. */
  benefits?: string;
  sections: readonly ServiceSection[];
  /** Label above the included-work list. Defaults to "What's included". */
  includesHeading?: string;
  bullets: readonly string[];
  tagline: string;
  ctaHeadline: string;
  ctaButton: string;
  metaTitle: string;
  metaDescription: string;
  galleryImage: string;
  galleryImageAlt: string;
  /** Full-width page banner. Use a 2000px+ photo; galleryImage is used when this is omitted. */
  heroImage?: string;
  heroImageAlt?: string;
  /** Photo beside the service copy. Falls back to related-project photos, then the hero. */
  aboutImage?: string;
  aboutImageAlt?: string;
  icon:
    | "landscaping"
    | "irrigation"
    | "hardscapes"
    | "lighting"
    | "water-features"
    | "kitchens"
    | "drainage"
    | "lawn"
    | "seasonal"
    | "garden"
    | "maintenance";
  /** Partnerships, products, or certifications unique to this service. */
  highlights?: readonly ServiceHighlight[];
};

export const services: ServiceDef[] = [
  {
    slug: "landscape-enhancements",
    legacyId: "design",
    name: "Landscape Enhancements",
    navLabel: "Landscape Enhancements",
    inNav: true,
    family: "construction",
    workCategory: "landscape-design",
    eyebrow: "Florence, SC",
    headline: "Improve the landscape",
    headlineAccent: "you already have",
    intro:
      "Landscape enhancements improve what is already there—beds, trees, shrubs, bed edging, decorative rock, and planting—without requiring a full-yard renovation.",
    body: "Landscape enhancements improve the planting you already have—beds, trees, shrubs, bed edging, decorative rock, and new plants—without tearing out a finished yard. On Irby Street, we often redo a front bed that has thinned out while the lawn is still fine. Those plants come from growers we have bought from for years, not a box-store rack or a nursery selling tired stock. We look at what is working, what is tired, and what the property needs from the street and from the house, then install the plant and bed work as one job.",
    benefits:
      "The result is a landscape that looks more complete and is easier to live with: stronger curb appeal, healthier plants in soil that can actually support them, and updates you can enjoy without the cost or disruption of a full-yard rebuild.",
    sections: [
      {
        title: "Flower beds and planting",
        body: "Flower bed installation lays out beds, plants, and shrubs, with soil prep and mulch so new planting looks settled in from day one.",
      },
      {
        title: "Bed edging",
        body: "Landscape bed edging separates the bed from the lawn or walk and keeps mulch in place. We set the edge as part of the planting job, or redefine an existing edge when the bed is already there.",
      },
      {
        title: "Trees and shrubs",
        body: "Tree landscaping and shrub planting place new trees and shrubs from growers we have bought from for years, for scale, screening, and long-term health. A plant off a box-store rack is not what we put in the ground.",
      },
      {
        title: "Decorative rock",
        body: "Rock landscaping uses decorative rock in beds and around planting where mulch is not the right finish. We place it so the bed still reads as part of the yard.",
      },
      {
        title: "Updates without a teardown",
        body: "Enhancements may include adding or replacing plants, trees, beds, edging, mulch, or rock without requiring a complete landscape renovation.",
      },
      {
        title: "Sod installation",
        body: "New lawns and tired turf are a separate job: lawn replacement and sod installation, not a planting update.",
      },
    ],
    bullets: [
      "Beds, trees, and shrubs installed as one planting plan.",
      "Site prep and soil work before anything goes in the ground.",
      "Updates when you need an improvement, not a full teardown.",
    ],
    tagline: "Beds, trees, and planting that improve the yard you have.",
    ctaHeadline: "Ready to refresh the planting?",
    ctaButton: "Request a free estimate",
    metaTitle: "Landscape Enhancements in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Landscape enhancements in Florence, SC: flower beds, bed edging, decorative rock, trees, shrubs, and planting updates without a full renovation.",
    galleryImage: siteImages.coitLawnFramed,
    galleryImageAlt: "A striped lawn framed by trees, shrubs, and a crepe myrtle",
    icon: "landscaping",
    highlights: [SERVICE_HIGHLIGHTS.suppliers],
  },
  {
    slug: "sod-installation",
    legacyId: "turf-renovation",
    name: "Sod Installation",
    navLabel: "Sod Installation",
    inNav: true,
    family: "construction",
    workCategory: "landscape-design",
    eyebrow: "Sod and lawn rebuilds",
    headline: "New sod,",
    headlineAccent: "installed to last",
    intro:
      "Sod installation is the lawn-build side of the work, including lawn replacement: evaluate the existing lawn, correct the soil and grade, install sod, and check irrigation so the new lawn can establish.",
    body: "Sod installation is the lawn-build side of the landscape. Lawn replacement starts when the existing turf has to come out. A new house on Pamplico Highway often has grass that never took. We evaluate the soil, correct the grade, and loosen fill that builders packed hard. Most of the sod comes from Dargan Turf Farm in Darlington, which has supplied turf to the Pee Dee for years. Then we lay sod that matches the light: centipede or Zoysia where oaks shade the yard, Bermuda where the lawn is in full sun. Seed on that clay, or on that packed soil, does not fix it. Mowing and treatments after install are separate services.",
    benefits:
      "A rebuilt lawn changes how the whole property looks and how it holds up in the Pee Dee heat. Even coverage, a grade that sheds water, and irrigation that can actually reach the turf mean you are not fighting bare spots and runoff after the crew leaves.",
    sections: [
      {
        title: "Sod installation",
        body: "We prep the soil, set the grade, and lay the sod tight the same day. Most of that grass comes from Dargan Turf Farm in Darlington. The new lawn is watered before we leave. For the first weeks it needs water often enough that the roots grab, and it needs feet kept off it. Irrigation is checked so the coverage actually reaches the turf. Under the oaks in West Florence, the grass in the shade cannot be the same grass sitting in the open sun.",
      },
      {
        title: "Lawn replacement",
        body: "Lawn replacement is for a lawn that is failing. We remove the tired turf, correct the grade, and rebuild it with soil prep, sod, and an irrigation check, rather than asking worn grass to recover on its own.",
      },
      {
        title: "Establishment",
        body: "We leave watering and care instructions so the new turf has a fair start after we leave the site.",
      },
      {
        title: "Lawn maintenance",
        body: "Mowing, edging, and cleanup once the new lawn is on a regular schedule.",
      },
      {
        title: "Turf care",
        body: "Fertilization and weed control once the sod is ready for a treatment plan.",
      },
    ],
    bullets: [
      "Existing turf and soil evaluated before we recommend a variety.",
      "Removals, grading, and soil prep before sod goes down.",
      "Irrigation coverage checked and establishment instructions at handover.",
    ],
    tagline: "Sod and lawn rebuilds, installed correctly.",
    ctaHeadline: "Need sod installed?",
    ctaButton: "Request a free estimate",
    metaTitle: "Sod Installation in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Sod installation and lawn replacement in Florence, SC. We fix the grade and packed soil, then lay centipede, Bermuda, or Zoysia sod that matches the light.",
    galleryImage: siteImages.coitSunroomLawn,
    galleryImageAlt: "A striped lawn after turf work, with planting beds and a white sunroom",
    icon: "landscaping",
    highlights: [SERVICE_HIGHLIGHTS.suppliers],
  },
  {
    slug: "hardscapes",
    legacyId: "hardscapes",
    name: "Hardscapes",
    navLabel: "Hardscapes",
    inNav: true,
    family: "construction",
    workCategory: "hardscapes",
    eyebrow: "Outdoor living",
    headline: "Patios, walks, walls,",
    headlineAccent: "and fire features",
    intro:
      "Hardscapes are the built outdoor rooms—patio design, walkways, steps, retaining walls, and fire features—set on a prepared base so they drain and last.",
    body: "Hardscapes are the built outdoor rooms—patios, walkways, steps, walls, and fire features—set on a prepared base so they drain and last in local weather. Near the Country Club of South Carolina, the patio, the walk, and the wall are built on that prepared base. We build them with ClifRock Panel Masonry, lightweight fiber-reinforced concrete molded to look like natural stone. Patio design and the wall layout come first. Then we excavate, compact the base, and install the panels, pavers, natural stone, outdoor steps, seating walls, or retaining walls as part of the same job. Outdoor kitchens are a related build when you want cooking and gathering in the same space.",
    benefits:
      "A well-built hardscape gives you usable outdoor living, cleaner circulation through the yard, and a surface that does not heave or pond after storms. It also ties the house to the planting so the property reads as one landscape, not a patio dropped on the lawn.",
    sections: [
      {
        title: "Patios and walkways",
        body: "Patio design comes first: layout, elevations, and how you will use the space. We then lay paver surfaces on a compacted base, with joints and edges finished and the surrounding planting tied in. Walkway landscaping uses that same base so the path drains with the patio.",
      },
      {
        title: "Natural stone",
        body: "Stone landscaping is natural stone on patios, walks, and walls, set on the same prepared base as the rest of the hardscape so the stone drains and stays put.",
      },
      {
        title: "Outdoor steps",
        body: "Outdoor step construction ties a change in grade to the patio or walk. We build the steps on a compacted base, with the rise and run set so they are comfortable to use and drain with the rest of the hardscape.",
      },
      {
        title: "Retaining walls",
        body: "Retaining wall design starts with the grade and how water moves. We design the wall for that slope, then build it so the yard can step down and the soil stays where it belongs.",
      },
      {
        title: "Seating walls",
        body: "Seating wall construction adds a low wall you can sit on, usually at the edge of a patio or fire feature. The wall is part of the hardscape, built on the same base as the surface it borders.",
      },
      {
        title: "Fire features",
        body: "Fire pit installation and masonry-style fire features are built in the same ClifRock Panel Masonry as the patio and the walls.",
      },
      {
        title: "Outdoor kitchens",
        body: "Outdoor kitchen construction is the layout, foundation, structure, appliances, and the hardscape around the grill.",
      },
    ],
    bullets: [
      "Layout, elevations, and drainage planned before excavation.",
      "Compacted base, then pavers, stone, walls, or steps.",
      "Joints, edges, and surrounding landscape finished together.",
    ],
    tagline: "Built outdoor living that holds up in Florence.",
    ctaHeadline: "Ready for a patio or outdoor living space?",
    ctaButton: "Request a free estimate",
    metaTitle: "Hardscapes in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Hardscape patio design, walkways, natural stone, outdoor steps, retaining walls, and fire features in Florence, SC from Innovative Landscape Design.",
    galleryImage: siteImages.services.hardscapesCover,
    galleryImageAlt: "Herringbone brick courtyard with stone edging, planters, and planting beds",
    icon: "hardscapes",
    highlights: [SERVICE_HIGHLIGHTS.clifRock],
  },
  {
    slug: "outdoor-kitchens",
    legacyId: "kitchens",
    name: "Outdoor Kitchens",
    navLabel: "Outdoor Kitchens",
    inNav: false,
    family: "construction",
    workCategory: "hardscapes",
    eyebrow: "ClifRock certified",
    headline: "Cook and gather",
    headlineAccent: "in the landscape",
    intro:
      "An outdoor kitchen is planned as part of the landscape—layout, foundation, structure, appliances, and the hardscape around it—so it works as a real gathering space, not an add-on.",
    body: "Outdoor kitchen construction is planned as part of the landscape. In Queensferry, the counter and the grill are planned with the patio, not added after the walking surface is already down. Layout, foundation, utilities, the counter and the grill, and the patio around them are one build. A grill on a cart is not this job. A counter in full sun is a kitchen you will not use in July, so the cover is part of the plan.",
    benefits:
      "You get a gathering space you will use: cooking, seating, and traffic planned together, gas, electric, and water run before the counter goes on, and the patio and planting finished so the kitchen belongs in the yard.",
    sections: [
      {
        title: "Layout and features",
        body: "We plan the grill, the counter, the seating, and how people walk through. Shade is part of that plan. The cover, or the shade from the house, is decided before the foundation is poured. We are a certified ClifRock installer when that masonry is the right build.",
      },
      {
        title: "Foundation, utilities, and cover",
        body: "Site prep and the foundation come first. Gas, electric, and water are run into the kitchen before the counter goes on, not fished in later. Then the structure, the cover, and the finishes.",
      },
      {
        title: "Hardscapes",
        body: "The patio around the kitchen is part of the same build, so the cooking area and the walking surface are planned together.",
      },
      {
        title: "Drainage and grading",
        body: "Water is moved off the kitchen and the patio before the surface is set.",
      },
      {
        title: "Landscape lighting",
        body: "Lighting for the kitchen and the places you sit, so the space works after dark.",
      },
    ],
    bullets: [
      "Certified ClifRock installer for custom outdoor living features.",
      "Grills, appliances, countertops, storage, and utilities coordinated in one build.",
      "Surrounding hardscape and landscape finished with the kitchen.",
    ],
    tagline: "Outdoor kitchens built into the landscape.",
    ctaHeadline: "Want an outdoor kitchen in your yard?",
    ctaButton: "Request a free estimate",
    metaTitle: "Outdoor Kitchens in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Outdoor kitchen construction in Florence, SC: layout, utilities, cover, and the patio around the grill. ClifRock certified installer.",
    galleryImage: siteImages.services.hardscapesCover,
    galleryImageAlt: "Brick courtyard and sitting walls ready for outdoor living",
    aboutImage: projectImages.churchWalks,
    aboutImageAlt: "Herringbone paver walks and planting on a finished hardscape",
    icon: "kitchens",
    highlights: [SERVICE_HIGHLIGHTS.clifRock],
  },
  {
    slug: "water-features",
    legacyId: "water-features",
    name: "Water Features",
    navLabel: "Water Features",
    inNav: true,
    family: "construction",
    workCategory: "water-features",
    eyebrow: "Ponds & waterfalls",
    headline: "Waterfalls, ponds,",
    headlineAccent: "and streams",
    intro:
      "A water feature is sized and sited for the yard, then built as stone, plumbing, and planting together—so it looks settled in and keeps circulating.",
    body: "Water features cover outdoor water feature design, waterfall installation, and pond installation. We size and site the feature for the yard, then build it as stone, plumbing, and planting together so it looks settled in and keeps circulating.",
    benefits:
      "Moving water cools a sitting area, masks street noise, and gives the landscape a focal point you can hear from the house. Built as one system, it keeps circulating instead of turning into a maintenance headache.",
    sections: [
      {
        title: "Waterfalls and streams",
        body: "Moving water built with stone and planting so the feature reads as part of the grade, not a kit dropped in the corner.",
      },
      {
        title: "Ponds",
        body: "Basin, circulation, and surrounding landscape sized to the property and how you want to use it.",
      },
      {
        title: "Pumps and circulation",
        body: "Plumbing, pumps, and filtration or circulation components installed and tested before we walk you through operation.",
      },
    ],
    bullets: [
      "Type, size, and location planned before excavation.",
      "Basin, plumbing, pumps, and stone built as one system.",
      "Surrounding landscape completed with the feature.",
    ],
    tagline: "Moving water, built into the landscape.",
    ctaHeadline: "Ready for a waterfall or pond in your yard?",
    ctaButton: "Request a free estimate",
    metaTitle: "Water Features in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Custom waterfalls, ponds, and streams in Florence, SC. Basin, pumps, stone, and planting designed and built by Innovative Landscape Design.",
    galleryImage: siteImages.services.waterFeaturesCover,
    galleryImageAlt: "Multi-tiered backyard waterfall and stream with natural stone and plantings",
    icon: "water-features",
    highlights: [SERVICE_HIGHLIGHTS.clifRock],
  },
  {
    slug: "drainage-grading",
    legacyId: "drainage",
    name: "Drainage & Grading",
    navLabel: "Drainage",
    inNav: false,
    family: "construction",
    workCategory: "hardscapes",
    eyebrow: "Water in the right place",
    headline: "Move water away",
    headlineAccent: "from problem areas",
    intro:
      "Drainage and grading fix how water moves across the property—low spots, soggy beds, and runoff toward the house—before planting or hardscape is asked to live with a bad grade.",
    body: "Drainage and grading fix how water moves across the property—low spots, soggy beds, and runoff toward the house—before planting or hardscape is asked to live with a bad grade. On Alligator Road, water sits in the low spots and runs toward the house. We evaluate elevations and flow, regrade where the soil is the problem, and install catch basins, piping, or swales when a system is needed.",
    benefits:
      "Getting water off the house, out of beds, and into the right path protects foundations, keeps turf from drowning, and makes the rest of the landscape last. It is often the difference between a yard that stays usable after rain and one that stays wet.",
    sections: [
      {
        title: "Evaluation",
        body: "Elevations, water flow, low areas, and where water is actually going during a rain.",
      },
      {
        title: "Grading",
        body: "Yard grading corrects areas where the soil itself is the problem, so water sheds the way it should.",
      },
      {
        title: "Drainage systems",
        body: "Catch basins, piping, swales, and related components when the grade alone is not enough.",
      },
    ],
    bullets: [
      "Elevations and water flow evaluated before we recommend a fix.",
      "Regrading where the soil is the problem.",
      "Catch basins, piping, and swales when a system is needed.",
    ],
    tagline: "Get water off the problem and into the right path.",
    ctaHeadline: "Have a low spot or a wet yard?",
    ctaButton: "Request a free estimate",
    metaTitle: "Drainage & Grading in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Yard drainage and grading in Florence, SC. We evaluate water flow, regrade low areas, and install catch basins, piping, and swales.",
    galleryImage: siteImages.services.landscapeCover,
    galleryImageAlt: "Finished front yard with planting beds and a striped lawn",
    icon: "drainage",
  },
  {
    slug: "total-landscape-maintenance",
    legacyId: "total-maintenance",
    name: "Total Landscape Maintenance",
    navLabel: "Total Maintenance",
    inNav: false,
    family: "maintenance",
    workCategory: "landscape-design",
    eyebrow: "Full-property program",
    headline: "One plan for the",
    headlineAccent: "whole landscape",
    intro:
      "Total landscape maintenance is the full-property program: lawn, beds, pruning, seasonal cleanup, and color on one schedule based on what the landscape actually needs.",
    body: "Total landscape maintenance is the full-property care program: lawn, beds, pruning, seasonal cleanup, and color on one schedule based on what the landscape actually needs—not a generic mow-and-go list.",
    benefits:
      "One plan keeps the whole property presentation-ready: turf, beds, and seasonal work handled together so nothing is left to wait until it looks neglected. Homes, HOAs, and commercial sites can all run on a total plan with frequency matched to the site.",
    sections: [
      {
        title: "Lawn maintenance services",
        body: "Mowing, edging, trimming, and blowing as part of the same visit that covers the rest of the property.",
      },
      {
        title: "Turf care",
        body: "Fertilization, weed control, and related lawn applications through our Elite Turf partnership.",
      },
      {
        title: "Mulch and pine straw",
        body: "Bed refresh with mulch or pine straw, edges redefined, and surrounding lawn and hardscape cleaned.",
      },
      {
        title: "Pruning and cleanup",
        body: "Selective pruning for appearance, size, and plant health, with debris hauled off.",
      },
      {
        title: "Seasonal cleanup",
        body: "Spring and fall debris, cutback, and bed cleanup so the property is ready for the next season.",
      },
      {
        title: "Seasonal color and enhancements",
        body: "Annuals and rotating color displays when you want beds to change with the season.",
      },
      {
        title: "Lawn care services",
        body: "Mowing, fertilization, cleanup, mulch, shrub trimming, seasonal color, and grass painting can each be booked on their own.",
      },
    ],
    bullets: [
      "One plan for lawn, beds, pruning, and seasonal work.",
      "Frequency and scope set from the landscape, not a one-size checklist.",
      "Elite Turf applications available through the lawn portion of the program.",
      "Homes, HOAs, and commercial properties can all run on a total plan.",
    ],
    tagline: "The full-property care program.",
    ctaHeadline: "Want one plan for the whole property?",
    ctaButton: "Request a free estimate",
    metaTitle: "Total Landscape Maintenance in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Total landscape maintenance in Florence, SC: lawn, beds, pruning, seasonal cleanup, and color on one plan for homes and commercial properties.",
    galleryImage: siteImages.coitLawnFramed,
    galleryImageAlt: "A full property with striped lawn, beds, and trees kept on one plan",
    icon: "maintenance",
    highlights: [SERVICE_HIGHLIGHTS.eliteTurf],
  },
  {
    slug: "lawn-maintenance",
    legacyId: "lawn-maintenance",
    name: "Lawn Maintenance Services",
    navLabel: "Lawn Maintenance",
    inNav: false,
    family: "maintenance",
    workCategory: "landscape-design",
    eyebrow: "Turf care",
    headline: "Mow, edge, trim,",
    headlineAccent: "and blow",
    intro:
      "Lawn maintenance is turf-only care: mow at the right height, edge beds and hard surfaces, trim what the mower cannot reach, and blow paved areas after each visit.",
    body: "Lawn maintenance is turf-only care: we mow at the height the grass needs, edge beds and hard surfaces, trim what the mower cannot reach, and blow paved areas after each visit. In Windsor Forest, centipede, Bermuda, and Zoysia are not cut at the same height.",
    benefits:
      "A consistent mow-and-edge schedule keeps the property looking finished from the street, protects turf health, and makes the rest of the landscape read as cared-for. Height and frequency follow the season so the lawn is not scalped in summer or left ragged between visits.",
    sections: [
      {
        title: "Mowing, edging, and trimming",
        body: "Centipede stays taller through a Florence summer so the lawn does not scalp and burn. Bermuda can be cut shorter. Zoysia sits between them. We mow at that height, edge the beds and the hard surfaces, and trim what the mower cannot reach.",
      },
      {
        title: "Cleanup after each visit",
        body: "Walks, drives, and other paved surfaces are blown or cleaned so the property looks finished when we leave.",
      },
      {
        title: "Turf applications",
        body: "Fertilization, pre-emergent and post-emergent weed control, and related treatments can be added through turf care and our Elite Turf partnership.",
      },
    ],
    bullets: [
      "Mow, edge, trim, and blow on a set schedule.",
      "Height and frequency matched to the turf and the season.",
      "Preferred pricing on Elite Turf lawn applications.",
    ],
    tagline: "Clean turf, every visit.",
    ctaHeadline: "Need a lawn maintenance schedule?",
    ctaButton: "Request a free estimate",
    metaTitle: "Lawn Maintenance Services in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Lawn maintenance in Florence, SC: mowing at the right height for centipede, Bermuda, and Zoysia, plus edging, trimming, and blowing.",
    galleryImage: siteImages.coitSunroomLawn,
    galleryImageAlt: "Striped lawn after professional mowing in Florence, SC",
    aboutImage: siteImages.coitSunroomLawn,
    aboutImageAlt: "Striped lawn after professional mowing in Florence, SC",
    heroImage: siteImages.coitLawnAxis,
    heroImageAlt: "A striped lawn looking toward a white porch after professional mowing",
    icon: "lawn",
    highlights: [SERVICE_HIGHLIGHTS.eliteTurf],
  },
  {
    slug: "seasonal-cleanup",
    legacyId: "seasonal-cleanup",
    name: "Seasonal Cleanup",
    navLabel: "Seasonal Cleanup",
    inNav: false,
    family: "maintenance",
    workCategory: "landscape-design",
    eyebrow: "Spring and fall",
    headline: "Clear the debris",
    headlineAccent: "for the next season",
    intro:
      "Seasonal cleanup is the yard cleanup for spring and fall: leaves, limbs, plant debris, cutback, and bed cleaning so the property is ready for the season ahead.",
    body: "Seasonal cleanup is the yard cleanup for spring and fall: leaves, limbs, plant debris, cutback, and bed cleaning so the property is ready for the season ahead. It is a defined visit, not a substitute for weekly lawn maintenance.",
    benefits:
      "Clearing debris and cutting back spent growth keeps beds from smothering, reduces hiding places for pests, and gives the lawn and planting a clean start. The property looks tended at the season change instead of carrying last year's mess into the next.",
    sections: [
      {
        title: "Leaf and debris removal",
        body: "Leaves, fallen limbs, and plant debris are cleared from lawns, beds, and hard surfaces.",
      },
      {
        title: "Cutback and bed cleaning",
        body: "We cut back or clean the plant material that needs it and tidy landscape beds before new growth or winter.",
      },
      {
        title: "Season changeover",
        body: "The goal is a property that is ready for the next season—not leftover piles and overgrown beds.",
      },
      {
        title: "Lawn maintenance",
        body: "Weekly mowing is a separate schedule. This visit is the spring or fall cleanup, not a substitute for that route.",
      },
    ],
    bullets: [
      "Spring and fall visits sized to the property.",
      "Debris, cutback, and bed cleaning in one trip.",
      "Fits homes, HOAs, and commercial sites.",
    ],
    tagline: "A clean start for spring or fall.",
    ctaHeadline: "Need a spring or fall cleanup?",
    ctaButton: "Request a free estimate",
    metaTitle: "Seasonal Cleanup in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Seasonal yard cleanup in Florence, SC: leaves, debris, cutback, and bed cleaning for spring and fall on homes and commercial properties.",
    galleryImage: siteImages.heroFrontYard,
    galleryImageAlt: "Maintained striped lawn and planting beds after seasonal cleanup",
    icon: "seasonal",
  },
  {
    slug: "seasonal-color",
    legacyId: "seasonal-color",
    name: "Seasonal Color and Enhancements",
    navLabel: "Seasonal Color",
    inNav: false,
    family: "maintenance",
    workCategory: "landscape-design",
    eyebrow: "Annuals and displays",
    headline: "Color that changes",
    headlineAccent: "with the season",
    intro:
      "Seasonal color and enhancements are rotating flowers and accent plants—designed, installed, and swapped so beds stay in bloom through the year.",
    body: "Seasonal color and enhancements are rotating flowers and accent plants—designed, installed, and swapped so beds stay in bloom through the year. In Five Points, those beds face the street. We remove spent material, amend soil, install the display, and finish with mulch and cleanup.",
    benefits:
      "Beds stay in season at the front door, an HOA entrance, or a commercial entrance, which is often the first thing people see. Color that is planned for the property looks intentional, not like leftover flats.",
    sections: [
      {
        title: "Display design",
        body: "Color combinations and plant choices are planned for the season, the bed, and how the property is seen from the street or entrance.",
      },
      {
        title: "Changeout and soil prep",
        body: "Spent annuals come out, soil is amended as needed, and new flowers go in so the bed looks intentional on day one.",
      },
      {
        title: "Mulch and finish",
        body: "Mulch, light fertilization, and cleanup finish the install so the display sits cleanly in the landscape.",
      },
    ],
    bullets: [
      "Seasonal displays designed for the property, not leftover flats.",
      "Removal, soil prep, install, and cleanup as one visit.",
      "Works at a front door, an HOA entrance, or a commercial bed.",
    ],
    tagline: "Beds that stay in season.",
    ctaHeadline: "Want seasonal color in your beds?",
    ctaButton: "Request a free estimate",
    metaTitle: "Seasonal Color and Enhancements in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Seasonal color and enhancements in Florence, SC. Design, changeout, and install for homes, HOAs, and commercial properties.",
    galleryImage: siteImages.coitColorPalms,
    galleryImageAlt: "Seasonal color planting with coleus, begonias, and chartreuse groundcover",
    icon: "garden",
    highlights: [SERVICE_HIGHLIGHTS.suppliers],
  },
  {
    slug: "turf-care",
    legacyId: "turf-care",
    name: "Turf Care",
    navLabel: "Turf Care",
    inNav: false,
    family: "maintenance",
    workCategory: "landscape-design",
    eyebrow: "Lawn applications",
    headline: "Feed and protect",
    headlineAccent: "the turf",
    intro:
      "Turf care is the treatment side of the lawn: fertilization, weed control, and related applications so the grass stays healthy between mows.",
    body: "Turf care is the treatment side of the lawn: fertilization, weed control, and related applications so the grass stays healthy between mows. Near Florence Country Club, the schedule matches the type of grass, not one rate for every lawn. This is not mowing, and it is not a sod rebuild—those are separate services.",
    benefits:
      "A feeding and weed-control plan matched to the season keeps turf dense, greener, and better able to crowd out weeds. That protects the look of the lawn and the investment in mowing or a new install.",
    sections: [
      {
        title: "Fertilization",
        body: "Centipede wants a light feed. A heavy summer application in this heat burns more centipede than it helps. Bermuda takes more nitrogen, and it wants that feed earlier in the season. Zoysia sits between them. The schedule matches the grass, not a one-size bag.",
      },
      {
        title: "Weed control",
        body: "Pre-emergent and post-emergent treatments to keep the lawn from filling in with weeds.",
      },
      {
        title: "With lawn maintenance",
        body: "Turf care can sit on its own or run alongside mowing, edging, trimming, and blowing.",
      },
      {
        title: "Sod installation",
        body: "A lawn that has to be replaced, rather than treated, is sod installation and lawn replacement.",
      },
      {
        title: "Grass painting",
        body: "Winter color on dormant turf is grass painting. Feeding and weed control stay with turf care.",
        href: "/services/grass-painting",
      },
      {
        title: "Total landscape maintenance",
        body: "Turf care can also sit inside one plan for the whole property.",
      },
    ],
    bullets: [
      "Professional lawn applications through Elite Turf.",
      "Fertilization and weed control on a plan, not a one-off spray.",
      "Pairs with lawn maintenance or a total landscape program.",
    ],
    tagline: "Treatments that keep the lawn healthy.",
    ctaHeadline: "Need fertilization or weed control?",
    ctaButton: "Request a free estimate",
    metaTitle: "Turf Care in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Turf care in Florence, SC: fertilization and weed control for centipede, Bermuda, and Zoysia, through Elite Turf.",
    galleryImage: siteImages.coitLawnHero,
    galleryImageAlt: "A healthy striped lawn with planting beds and a crepe myrtle",
    icon: "lawn",
    highlights: [SERVICE_HIGHLIGHTS.eliteTurf],
  },
  {
    slug: "grass-painting",
    legacyId: "grass-painting",
    name: "Grass Painting",
    navLabel: "Grass Painting",
    inNav: false,
    family: "maintenance",
    workCategory: "landscape-design",
    eyebrow: "Dormant turf",
    headline: "Green while",
    headlineAccent: "the grass sleeps",
    intro:
      "Grass painting sprays a turf colorant on dormant centipede, Bermuda, and Zoysia so the lawn stays green through winter.",
    body: "Grass painting colors dormant turf. It is the lawn painting people ask for when the grass has shut down for the winter. Around Florence, centipede, Bermuda, and Zoysia stop growing after the first hard frost and stay tan until they green up in spring. The grass is alive. We spray a turf colorant on the blades so the lawn looks green from the street, the parking lot, or the front door. Once it dries, rain leaves it in place.",
    benefits:
      "Rye overseeding holds the lawn back as it comes out of dormancy. The rye is still growing when centipede, Bermuda, or Zoysia is ready to wake up, and that competition slows the green-up. The winter color from rye is uneven, and the lawn has to be mowed and maintained all season while the permanent grass is dormant. Painting puts down an even coat, with no winter mowing schedule, and the lawn greens up in spring without a rye crop in the way.",
    sections: [
      {
        title: "Mow and clear first",
        body: "The color sits on the leaf. We mow at the dormant height and clear leaves and debris so the spray hits grass and the surface is even.",
      },
      {
        title: "Weather and dry time",
        body: "People and pets stay off the lawn until the color is dry, about an hour in fair weather. We schedule the visit with a dry window afterward. A frosted or very cold morning waits for another day.",
      },
      {
        title: "How long it holds",
        body: "Once it is dry, rain leaves the color in place. Wear and new growth take it off, so a dormant lawn stays unmowed after we paint. If the color thins, a second visit is usually about a month to six weeks later. In spring the new growth is mowed, the painted blades come off, and the lawn is green on its own.",
      },
    ],
    bullets: [
      "Mowed and cleared before the color goes on.",
      "An even winter coat, without a season of mowing rye.",
      "A follow-up when the color fades, then a normal spring green-up.",
    ],
    tagline: "Winter green for dormant lawns.",
    ctaHeadline: "Want the lawn green through winter?",
    ctaButton: "Request a free estimate",
    metaTitle: "Grass Painting in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Grass painting in Florence, SC. Turf colorant on dormant centipede, Bermuda, and Zoysia for homes, businesses, churches, and HOAs.",
    galleryImage: siteImages.services.grassPaintingHero,
    galleryImageAlt: "Dormant tan turf being sprayed green in front of Chick-fil-A in Florence",
    aboutImage: siteImages.services.grassPaintingAbout,
    aboutImageAlt: "Painted green turf beside dormant grass in front of the Chick-fil-A sign in Florence",
    heroImage: siteImages.services.grassPaintingHero,
    heroImageAlt: "Dormant tan turf being sprayed green in front of Chick-fil-A in Florence",
    icon: "lawn",
  },
  {
    slug: "mulch-and-pine-straw",
    legacyId: "mulch",
    name: "Mulch and Pine Straw",
    navLabel: "Mulch and Pine Straw",
    inNav: false,
    family: "maintenance",
    workCategory: "landscape-design",
    eyebrow: "Beds and edges",
    headline: "Fresh beds,",
    headlineAccent: "clean edges",
    intro:
      "Mulch and pine straw is a defined bed-refresh: measure, clean, redefine edges, install the material, and clean the surrounding lawn and hardscape.",
    body: "Mulch and pine straw is a bed-refresh: we measure, clean, redefine edges, install the material, and clean the surrounding lawn and hardscape. You can buy it as its own visit or include it in a plan for the whole property.",
    benefits:
      "Fresh material holds moisture, keeps weeds down, and makes beds look finished from the street. Clean edges and a tidy install are often the fastest way to make a property look cared-for without a full planting overhaul.",
    sections: [
      {
        title: "Measure and prep",
        body: "Beds are measured, cleaned, and prepared so the new material sits on a tidy surface, not last year’s debris.",
      },
      {
        title: "Mulch or pine straw",
        body: "We install the material specified for the property—mulch or pine straw—at a depth that covers soil and holds moisture.",
      },
      {
        title: "Edges and cleanup",
        body: "Edges are redefined when needed, and surrounding lawn and hardscape are cleaned so the property looks finished.",
      },
      {
        title: "Total landscape maintenance",
        body: "The same bed refresh can be part of one plan for the whole property instead of a one-time visit.",
      },
    ],
    bullets: [
      "Beds measured, cleaned, and edged before material goes down.",
      "Mulch or pine straw installed to the spec for the property.",
      "Surrounding lawn and hardscape cleaned at the end of the visit.",
    ],
    tagline: "Beds refreshed, edges defined.",
    ctaHeadline: "Need mulch or pine straw installed?",
    ctaButton: "Request a free estimate",
    metaTitle: "Mulch and Pine Straw in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Mulch and pine straw installation in Florence, SC. We measure, edge, install, and clean up beds for homes and commercial properties.",
    galleryImage: siteImages.coitMulchBed,
    galleryImageAlt: "A mulched planting bed of irises beside a stone walk",
    icon: "garden",
    highlights: [SERVICE_HIGHLIGHTS.suppliers],
  },
  {
    slug: "pruning-and-cleanup",
    legacyId: "pruning",
    name: "Pruning and Cleanup",
    navLabel: "Pruning and Cleanup",
    inNav: false,
    family: "maintenance",
    workCategory: "landscape-design",
    eyebrow: "Trees and shrubs",
    headline: "Prune for health",
    headlineAccent: "and shape",
    intro:
      "Pruning and cleanup is shrub trimming and selective tree work: cut for appearance, size, structure, and plant health, then haul the debris and leave the property clean.",
    body: "Pruning and cleanup is shrub trimming and selective work on trees. Along Third Loop Road, we often cut back a hedge that has grown over the walk. We evaluate what the plant needs, prune for appearance, size, structure, and health, then haul the debris and leave the property clean.",
    benefits:
      "The right cuts keep plants in scale with the house, improve health, and open up sight lines without the one-shape shear that weakens shrubs. You get a cleaner landscape and plants that can keep growing well after we leave.",
    sections: [
      {
        title: "Evaluate first",
        body: "We look at what the plant needs—size, structure, dead wood, and how it sits in the landscape—before making cuts.",
      },
      {
        title: "Shrub trimming",
        body: "Shrub trimming is cut for appearance, size, and plant health. We shape the shrub to the house and the bed, including a hedge that needs a clean line, rather than shearing every plant to one form.",
      },
      {
        title: "Debris and cleanup",
        body: "Cut material is removed and the surrounding landscape is cleaned so the visit does not leave a pile behind.",
      },
    ],
    bullets: [
      "Trees and shrubs evaluated before we prune.",
      "Cuts for appearance, size, structure, and health.",
      "Debris hauled off and the property cleaned after.",
    ],
    tagline: "Shrub trimming and selective tree pruning.",
    ctaHeadline: "Need pruning on the property?",
    ctaButton: "Request a free estimate",
    metaTitle: "Pruning and Cleanup in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Pruning and cleanup in Florence, SC: shrub trimming and selective tree pruning with debris removal for homes and commercial properties.",
    galleryImage: siteImages.coitShapedBed,
    galleryImageAlt: "Shaped hedges and a color bed kept in scale with the walk and lawn",
    aboutImage: siteImages.coitShapedBed,
    aboutImageAlt: "Shaped hedges and a color bed kept in scale with the walk and lawn",
    heroImage: siteImages.coitPorchOverview,
    heroImageAlt: "A maintained garden and lawn seen from the porch, with shrubs kept in scale",
    icon: "garden",
  },
  {
    slug: "commercial-landscape-maintenance",
    legacyId: "commercial-landscape-maintenance",
    name: "Commercial Landscape Maintenance",
    navLabel: "Commercial Landscape Maintenance",
    inNav: false,
    family: "maintenance",
    workCategory: "commercial-landscape-maintenance",
    eyebrow: "Businesses and HOAs",
    headline: "Lawn care for",
    headlineAccent: "the property",
    intro:
      "Commercial landscape maintenance is scheduled lawn care for businesses, HOAs, and other managed sites: mow, edge, trim, and blow on a frequency the property can keep.",
    body: "Commercial landscape maintenance is commercial lawn maintenance for businesses, HOAs, and other managed sites. A property off I-20 is seen from the parking lot and from the interstate. We mow, edge, trim, and blow on a schedule built around access and that view, so the turf looks finished for customers, tenants, and the board.",
    benefits:
      "A property that stays presentable between board meetings and business hours, without a homeowner mowing schedule forced onto a parking lot or an entrance. Bed care, seasonal cleanup, grass painting, and color can be added as their own services when the site needs more than the lawn.",
    sections: [
      {
        title: "Mowing and edging",
        body: "Turf is cut at the height the grass needs, with edges along walks, curbs, and beds so the lawn reads as finished from the street.",
      },
      {
        title: "Trim and cleanup",
        body: "We trim what the mower cannot reach and blow walks, drives, and other paved areas before we leave the site.",
      },
      {
        title: "A schedule the site can keep",
        body: "Frequency follows the season and the property: access, occupied hours, and how often the entrance has to look sharp.",
      },
      {
        title: "Grass painting",
        body: "Dormant turf at an entrance can be colored for winter, so the property is green between the first hard frost and spring green-up.",
        href: "/services/grass-painting",
      },
      {
        title: "Commercial landscaping",
        body: "The build for the entrance, the beds, and the sight lines when the property needs more than a mowing schedule.",
      },
    ],
    bullets: [
      "Commercial lawn maintenance on a set schedule.",
      "Mow, edge, trim, and blow for businesses and HOAs.",
      "Scoped around access and how the property operates.",
    ],
    tagline: "Scheduled lawn care for businesses and HOAs.",
    ctaHeadline: "Need commercial lawn maintenance?",
    ctaButton: "Request a free estimate",
    metaTitle: "Commercial Landscape Maintenance in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Commercial landscape maintenance in Florence, SC: scheduled mowing, edging, trimming, and blowing for businesses, HOAs, and managed properties.",
    galleryImage: projectImages.churchCommercialAerial,
    galleryImageAlt: "Overhead view of maintained church grounds with curved walks and lawn panels",
    aboutImage: projectImages.churchCourtyard,
    aboutImageAlt: "A maintained church lawn and curved walk",
    heroImage: projectImages.churchCommercialAerial,
    heroImageAlt: "Overhead view of maintained church grounds with curved walks and lawn panels",
    icon: "lawn",
    highlights: [SERVICE_HIGHLIGHTS.eliteTurf],
  },
  {
    slug: "commercial-landscaping",
    legacyId: "commercial-landscaping",
    name: "Commercial Landscaping",
    navLabel: "Commercial Landscaping",
    inNav: false,
    family: "construction",
    workCategory: "commercial-landscaping",
    eyebrow: "Businesses, churches, and HOAs",
    headline: "An entrance that",
    headlineAccent: "has to look finished",
    intro:
      "Commercial landscaping is the build and the care for a business, a church, or an HOA, planned around parking, sight lines, and an entrance that has to look right on a Monday morning.",
    body: "Commercial landscaping is the build and the care for a business, a church, or an HOA. The entrance at McLeod Hospital has to look right when people pull in. A smaller entrance has to do the same. The plan accounts for parking, sight lines, and a front that still looks right after the crew leaves.",
    benefits:
      "The work happens around customers and tenants. Beds at a corner stay low enough for drivers to see, and the plants are chosen for heat off the asphalt. A maintenance rhythm is set with the build, so the property manager is not calling every time a shrub covers a window.",
    sections: [
      {
        title: "How a commercial site is different",
        body: "Irrigation cannot run at noon across a front walk. Corner beds stay low for sight lines, and the planting has to take the heat of a parking lot.",
      },
      {
        title: "Keeping it looking kept",
        body: "A one-day install with no plan for the next month looks rough fast. Trash, weeds, and a dead row of shrubs at the sign are what people notice, so the upkeep is part of the job.",
      },
      {
        title: "Commercial landscape maintenance",
        body: "Scheduled mowing, edging, trimming, and blowing for a business, church, or HOA after the entrance is built.",
      },
    ],
    bullets: [
      "Build and care for businesses, churches, and HOAs.",
      "Planting and layout planned around parking, walks, and sight lines.",
      "A maintenance rhythm set with the install.",
    ],
    tagline: "Commercial landscaping for an entrance that stays finished.",
    ctaHeadline: "Need the entrance to match the business?",
    ctaButton: "Request a free estimate",
    metaTitle: "Commercial Landscaping in Florence, SC | Innovative Landscape Design",
    metaDescription:
      "Commercial landscaping in Florence, SC for businesses, churches, and HOAs: planting, sight lines, and care that keeps the entrance finished.",
    galleryImage: projectImages.manorPatio,
    galleryImageAlt: "A commercial patio and planting at The Manor in Florence",
    aboutImage: projectImages.manorPuttingGarden,
    aboutImageAlt: "Maintained commercial grounds and garden beds at The Manor",
    heroImage: projectImages.churchCommercialAerial,
    heroImageAlt: "Overhead view of maintained commercial grounds with curved walks and lawn",
    icon: "landscaping",
    highlights: [SERVICE_HIGHLIGHTS.suppliers],
  },
];

export const constructionServices = services.filter((s) => s.family === "construction");
export const maintenanceServices = services.filter((s) => s.family === "maintenance");
export const navServices = constructionServices.filter((s) => s.inNav);

export function getServicesByFamily(family: ServiceFamily): ServiceDef[] {
  return services.filter((s) => s.family === family);
}

export function serviceHero(service: ServiceDef): { src: string; alt: string } {
  return {
    src: service.heroImage ?? service.galleryImage,
    alt: service.heroImageAlt ?? service.galleryImageAlt,
  };
}

export function getServiceBySlug(slug: string): ServiceDef | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServiceByLegacyId(legacyId: string): ServiceDef | undefined {
  return services.find((s) => s.legacyId === legacyId);
}

export function getServiceByWorkCategory(category: string): ServiceDef | undefined {
  return services.find((s) => s.workCategory === category && s.inNav) ?? services.find((s) => s.workCategory === category);
}

export function isServiceSlug(slug: string): boolean {
  return services.some((s) => s.slug === slug);
}

export const serviceSlugs = services.map((s) => s.slug);

export function servicePath(slug: string): string {
  return `/services/${slug}`;
}
