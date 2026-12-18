/**
 * Site photography (heroes, about, CTA, service covers).
 * Drop extra marketing photos in `public/images/site/misc/`.
 * Job galleries live in `public/images/projects/{slug}/`, not here.
 */
export const SITE_IMAGES_PATH = "/images/site";
export const PROJECTS_IMAGES_PATH = "/images/projects";

export const siteImages = {
  heroAerial: `${SITE_IMAGES_PATH}/hero-aerial.jpg`,
  heroFrontYard: `${SITE_IMAGES_PATH}/hero-front-yard.jpg`,
  ctaAerial: `${SITE_IMAGES_PATH}/cta-aerial.jpg`,
  ogShare: `${SITE_IMAGES_PATH}/og-share.jpg`,
  aboutBackyard: `${SITE_IMAGES_PATH}/about-sunroom.jpg`,
  aboutGardenBed: `${SITE_IMAGES_PATH}/about-color-bed.jpg`,
  aboutBg: `${SITE_IMAGES_PATH}/about-bg.jpg`,
  aboutConsultation: `${SITE_IMAGES_PATH}/about-consultation.jpg`,
  gardenPath: `${SITE_IMAGES_PATH}/garden-path.jpg`,
  gardenEstate: `${SITE_IMAGES_PATH}/garden-estate.jpg`,
  coitHero: `${SITE_IMAGES_PATH}/coit-path-hero.jpg`,
  coitLawnHero: `${SITE_IMAGES_PATH}/coit-home-hero.jpg`,
  coitLawnAxis: `${SITE_IMAGES_PATH}/coit-lawn-view.jpg`,
  coitSunroomLawn: `${SITE_IMAGES_PATH}/coit-sunroom.jpg`,
  coitColorPalms: `${SITE_IMAGES_PATH}/coit-color-palms.jpg`,
  coitCourtyard: `${SITE_IMAGES_PATH}/coit-brick-courtyard.jpg`,
  coitFlagstoneGarden: `${SITE_IMAGES_PATH}/coit-flagstone-garden.jpg`,
  coitSteppingStones: `${SITE_IMAGES_PATH}/coit-stepping-stones.jpg`,
  coitMulchBed: `${SITE_IMAGES_PATH}/coit-mulch-bed.jpg`,
  coitDripUrn: `${SITE_IMAGES_PATH}/coit-irrigation-urn.jpg`,
  coitDriveIsland: `${SITE_IMAGES_PATH}/coit-entry-island.jpg`,
  coitShapedBed: `${SITE_IMAGES_PATH}/coit-shaped-bed.jpg`,
  coitLawnFramed: `${SITE_IMAGES_PATH}/coit-lawn-garden.jpg`,
  coitPorchOverview: `${SITE_IMAGES_PATH}/coit-porch-overview.jpg`,
  coitLawnWalk: `${SITE_IMAGES_PATH}/coit-lawn-walk.jpg`,
  coitGardenLawn: `${SITE_IMAGES_PATH}/coit-garden-lawn.jpg`,
  colorLawnFront: `${SITE_IMAGES_PATH}/color-lawn-front.jpg`,
  bedAerial: `${SITE_IMAGES_PATH}/bed-aerial.jpg`,
  brigadooneHero: `${SITE_IMAGES_PATH}/brigadoone-hero.jpg`,
  services: {
    landscapeCover: `${SITE_IMAGES_PATH}/services/landscape-cover.jpg`,
    hardscapesCover: `${SITE_IMAGES_PATH}/services/hardscapes-cover.jpg`,
    lightingCover: `${SITE_IMAGES_PATH}/services/lighting-cover.jpg`,
    lightingHero: `${SITE_IMAGES_PATH}/services/lighting-house-hero.jpg`,
    waterFeaturesCover: `${SITE_IMAGES_PATH}/services/water-features-cover.jpg`,
    hardscapes: `${SITE_IMAGES_PATH}/services/hardscapes.jpg`,
    lighting: `${SITE_IMAGES_PATH}/services/lighting.jpg`,
    lightingNight: `${SITE_IMAGES_PATH}/services/lighting-night.jpg`,
    irrigation: `${SITE_IMAGES_PATH}/services/irrigation.jpg`,
    design: `${SITE_IMAGES_PATH}/services/design-legend.jpg`,
    grassPaintingHero: `${SITE_IMAGES_PATH}/services/grass-painting-cfa-hero.jpg`,
    grassPaintingAbout: `${SITE_IMAGES_PATH}/services/grass-painting-panel.jpg`,
  },
  process: {
    prepare: `${SITE_IMAGES_PATH}/process/prepare.jpg`,
    install: `${SITE_IMAGES_PATH}/process/install.jpg`,
    maintain: `${SITE_IMAGES_PATH}/process/maintain.jpg`,
  },
} as const;

const MANOR = `${PROJECTS_IMAGES_PATH}/florence-sc-commercial-landscape-the-manor`;
const BYRNES = `${PROJECTS_IMAGES_PATH}/florence-sc-residential-landscape-byrnes-boulevard`;
const COIT = `${PROJECTS_IMAGES_PATH}/florence-sc-residential-landscape-maintenance-coit-street`;
const CHURCH = `${PROJECTS_IMAGES_PATH}/bennettsville-sc-commercial-landscape-bennettsville-first-presbyterian-church`;

/** Project-gallery photos reused as page heroes and related marketing images. */
export const projectImages = {
  manorAerial: `${MANOR}/DJI_0139.JPG`,
  manorCourtyard: `${MANOR}/2018-04-28 11.17.19.jpg`,
  manorPergola: `${MANOR}/2018-04-28 11.17.28.jpg`,
  manorGazebo: `${MANOR}/20200731_115952.jpg`,
  manorGazeboWalk: `${MANOR}/Resized_20200623_151102.jpeg`,
  manorPuttingGarden: `${MANOR}/20200731_120008.jpg`,
  manorPatio: `${MANOR}/20200827_193300.jpg`,
  byrnesFountain: `${BYRNES}/03.jpg`,
  byrnesStream: `${BYRNES}/01.jpg`,
  byrnesPineStraw: `${BYRNES}/06.jpg`,
  byrnesBeds: `${BYRNES}/10.jpg`,
  coitPorch: `${COIT}/photo-05.jpg`,
  coitColorWall: `${COIT}/photo-07.jpg`,
  coitPlanter: `${COIT}/photo-12.jpg`,
  coitIsland: `${COIT}/photo-27.jpg`,
  coitAnnuals: `${COIT}/photo-03.jpg`,
  coitLawn: `${COIT}/photo-18.jpg`,
  churchWalks: `${CHURCH}/07.jpg`,
  churchCourtyard: "/images/site/church-landscape-hero.jpg",
  churchCommercialAerial: "/images/site/church-commercial-aerial.jpg",
} as const;
