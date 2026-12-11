import { AboutSection } from "./components/AboutSection";
import { CategoryGates } from "./components/CategoryGates";
import { CtaSection } from "./components/CtaSection";
import { CustomerPortalNote } from "./components/CustomerPortalNote";
import { Hero } from "./components/Hero";
import { PortfolioMarquee } from "./components/PortfolioMarquee";
import { ProcessStory } from "./components/ProcessStory";
import { ReviewsSection } from "./components/ReviewsSection";
import { siteImages } from "@/lib/siteImages";

export default function Home() {
  return (
    <div className="home">
      <Hero />
      <AboutSection />
      <CategoryGates />
      <ProcessStory family="company" />
      <CustomerPortalNote compact />
      <PortfolioMarquee />
      <ReviewsSection />
      <CtaSection
        revealFixed
        asHeading={false}
        backgroundImage={siteImages.ctaAerial}
        backgroundImageAlt="Aerial view of a curved front-yard lawn and planting beds"
      />
    </div>
  );
}
