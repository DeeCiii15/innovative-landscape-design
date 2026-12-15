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
              As a landscaper in Florence, South Carolina, we set the work apart in the design phase. We
              meet you in person on site and develop a game plan. We then draw that plan in 2D and 3D. That{" "}
              <Link href="/service-category/landscape-design">landscape design</Link> shows the sod, the
              flower beds, the sprinkler system, and the rest of the property, so you can see a lot on Forest
              Lake, a front yard on Irby Street, or a house on Pamplico Highway before anything is torn out.
            </p>
            <p>
              We have longstanding relationships with local landscape suppliers and with suppliers
              across much of the Southeast.{" "}
              <Link href="/services/landscape-enhancements">Beds, trees, and shrubs</Link> come from that
              network: a broad selection of plants, materials, and specialty products, not a box-store rack.{" "}
              <Link href="/services/hardscapes">Hardscapes</Link> use ClifRock Panel Masonry, lightweight
              fiber-reinforced concrete molded to look like natural stone. Most{" "}
              <Link href="/services/sod-installation">new sod</Link> comes from Dargan Turf Farm in
              Darlington, which has supplied turf to the Pee Dee for years.{" "}
              <Link href="/service-category/sprinkler-systems">Irrigation</Link> runs on Orbit B-hyve
              controllers. They watch the weather, and we can change the schedule from the office when the
              weather turns hot and dry.{" "}
              <Link href="/service-category/landscape-lighting">Landscape lighting</Link> is CAST. We are
              certified installers, and the fixtures light the trees, the walk, and the house after dark all
              year.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
