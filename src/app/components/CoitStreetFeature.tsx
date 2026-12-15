import Image from "next/image";
import Link from "next/link";
import { siteImages } from "@/lib/siteImages";

const PROJECT_HREF = "/portfolio/florence-sc-residential-landscape-maintenance-coit-street";

const stills = [
  {
    src: siteImages.coitFlagstoneGarden,
    alt: "A flagstone path through planted beds on Coit Street in Florence",
  },
  {
    src: siteImages.coitCourtyard,
    alt: "A brick courtyard and planted island on Coit Street",
  },
  {
    src: siteImages.coitDripUrn,
    alt: "Drip irrigation watering plantings in a stone bed on Coit Street",
  },
] as const;

export function CoitStreetFeature() {
  return (
    <section id="coit-street" className="coit-feature" aria-labelledby="coit-feature-heading">
      <div className="container-main coit-feature__layout">
        <div className="coit-feature__hero">
          <Image
            src={siteImages.coitLawnHero}
            alt="A striped lawn, crepe myrtle, and planting beds in front of a white house on Coit Street"
            fill
            sizes="(min-width: 900px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="coit-feature__copy">
          <h1 id="coit-feature-heading" className="heading-section">
            Featured landscape
          </h1>
          <p className="coit-feature__place">Coit Street</p>
          <div className="coit-feature__body lead">
            <p>
              This historic house in downtown Florence is our poster child. Years ago, we started this
              landscape from the ground up. We planted the bushes and the trees, and we installed the
              irrigation, the hardscapes, the water features, and the sod. This project allowed us to
              showcase our full range of services, and we are proud of the way it turned out. We are proud
              of the way it has stood the test of time over the years.
            </p>
            <p>
              This is a premier yard in Florence for design, detail, and landscape features. We have not
              seen another yard here that matches it. This is the level of detail you can expect in every
              project that we take on.
            </p>
          </div>
          <Link
            href={PROJECT_HREF}
            className="link-arrow coit-feature__link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2"
          >
            See the Coit Street project
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-4" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
      <div className="container-main">
        <ul className="coit-feature__stills">
        {stills.map((still) => (
          <li key={still.src}>
            <div className="coit-feature__still">
              <Image src={still.src} alt={still.alt} fill sizes="(min-width: 900px) 30vw, 100vw" className="object-cover" />
            </div>
          </li>
        ))}
        </ul>
      </div>
    </section>
  );
}
