import { HeroPhoto } from "./HeroPhoto";

type PageHeroProps = {
  title: string;
  /** Italic serif word(s), same role as “Florence” on the home hero. */
  accent?: string;
  /** Renders “{title} in Florence, SC”, with Florence and SC in the place style. */
  withPlace?: boolean;
  image: string;
  imageAlt?: string;
  /** Kept for callers; heroes never apply a dark overlay. */
  overlay?: boolean;
  /** Project pages keep the project name as the page h1. */
  titleAs?: "h1" | "p";
};

export function PageHero({
  title,
  accent,
  withPlace = false,
  image,
  imageAlt = "",
  titleAs = "h1",
}: PageHeroProps) {
  const label = withPlace ? `${title} in Florence, SC` : [title, accent].filter(Boolean).join(" ");
  const TitleTag = titleAs;

  return (
    <section className="hero page-hero" aria-label={label}>
      <div className="hero__media">
        <div className="hero__drift">
          <HeroPhoto src={image} alt={imageAlt} />
        </div>
      </div>

      <div className="container-main hero__inner">
        <div className="section-reveal flex flex-1 flex-col items-center justify-center text-center">
          <TitleTag className="heading-hero hero__headline hero__headline--page">
            {withPlace ? (
              <>
                {title} in <em className="hero__place">Florence</em>, <em className="hero__place">SC</em>
              </>
            ) : accent ? (
              <>
                {title ? <>{title} </> : null}
                <em className="hero__place">{accent}</em>
              </>
            ) : (
              title
            )}
          </TitleTag>
        </div>
      </div>
    </section>
  );
}
