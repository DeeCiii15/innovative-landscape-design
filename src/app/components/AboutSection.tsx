import Link from "next/link";
import { PhotoCollage } from "./PhotoCollage";
import { Reveal } from "./Reveal";
import { WelcomeLine } from "./WelcomeLine";
import { siteConfig } from "@/lib/siteConfig";

export function AboutSection() {
  return (
    <section id="about" className="about-block scroll-mt-24">
      <WelcomeLine />
      <PhotoCollage />

      <div className="container-main about-block__copy">
        <Reveal>
          <p className="heading-section">{siteConfig.aboutLead}</p>
        </Reveal>
        <Reveal delay={80}>
          <div className="about__body mt-6 lead">
            <p>{siteConfig.aboutIntro}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="heading-section about__work-label">{siteConfig.workLead}</p>
        </Reveal>
        <Reveal delay={160}>
          <div className="about__body about__work lead">
            <p>
              As a landscaper in Florence, South Carolina, we get calls all the time after hard rain, or
              when a new house is finished and the lot is still bare. Summers here are hot, and a storm can
              drop an inch of rain in an hour. Pee Dee clay holds that water, so a low yard in West Florence
              can stay wet for days. New lots off Second Loop and out toward Effingham are packed hard by
              builders. Putting grass on top of that clay, or on that packed soil, does not fix it.
            </p>
            <p>
              We start with the part that is failing. If water is sitting by the porch, we regrade the yard
              so the rain moves away from the house. When the clay still will not let it go, we add{" "}
              <Link href="/services/drainage-grading">drainage</Link>, a swale or a pipe, and give the water
              a way out. If a slope is washing out, we rebuild the bank before we plant anything on it. That
              is a <Link href="/services/hardscapes">retaining wall</Link>, steps where the yard changes
              level, or stone on the face so the soil stays put.
            </p>
            <p>
              Once the ground is stable, we build the yard you are going to use. We cut and plant the{" "}
              <Link href="/services/landscape-enhancements">beds, trees, and shrubs</Link>, set the edging,
              and lay the lawn so those pieces meet. Patios, walks, seating walls, and fire pits are the
              parts you walk on and sit on. If you want to cook outside, we build the{" "}
              <Link href="/services/outdoor-kitchens">outdoor kitchen</Link> into that patio, with the counter and
              the grill in place and enough shade to use it in July. A{" "}
              <Link href="/services/water-features">pond or a waterfall</Link> is planned with the rest of
              the yard, then built so the water stays in the basin and the edge meets the grass.{" "}
              <Link href="/services/sod-installation">New sod</Link> goes down only after the
              grade will hold it.{" "}
              <Link href="/service-category/sprinkler-systems">Irrigation</Link> is planned with that lawn
              and the new planting, with heads on the turf and drip on the beds. After the build, we{" "}
              <Link href="/services/total-landscape-maintenance">keep the grounds up</Link>, the beds, the
              shrubs, and the edges, whether it is a home or a business.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
