import { serviceByPath } from "@/content/services";
import Bubbles from "./Bubbles";
import InnerHero from "./InnerHero";
import ServiceCards from "./ServiceCards";

// A service page whose content has not been supplied yet, built from the same blocks as the hull cleaning page: the
// hero with the service's description and a contact button, a "Content to be added" section beside the service's
// photo, cards for the other services, and the closing call to action. Replace the middle section with the page's
// own sections (see app/underwater-hull-cleaning) once the copy arrives.
export default function ServicePlaceholder({ path }: { path: string }) {
  const { heading, text, image, enquiry } = serviceByPath(path);
  return (
    <>
      <InnerHero title={heading} short>
        <div className="svc-hero__copy">
          <p className="rm__lead">{text}</p>
          <div className="rm__actions">
            <a className="btn" href="/contact-us" data-enquire="" data-service={enquiry}>
              Get In Touch With Us
            </a>
          </div>
        </div>
      </InnerHero>

      <section data-dive="" className="svc-sec hexfield svc-sec--why" aria-labelledby="detailsTitle">
        <div className="wrap svc-split">
          <div className="svc-split__text">
            <p className="tbc__tag">Coming soon</p>
            <h2 id="detailsTitle" data-split="">
              Content to be added
            </h2>
            <p className="svc-intro">
              Full details of this service — its scope, methods and how we plan the work — will be published here. In
              the meantime, our team can discuss your requirement directly.
            </p>
            {/* Where the copy will go: the outline of paragraphs to come. */}
            <div className="tbc__lines" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="rm__actions">
              <a className="btn" href="/contact-us" data-enquire="" data-service={enquiry}>
                Discuss Your Requirement
              </a>
            </div>
          </div>
          <figure className="svc-figure" data-tide="">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
              data-parallax="6"
            />
          </figure>
        </div>
      </section>

      <ServiceCards current={path} />

      <section data-dive="" className="svc-cta" aria-labelledby="ctaTitle">
        <div className="wrap">
          <div className="svc-cta__panel">
            <Bubbles />
            <h2 id="ctaTitle">Need {heading}?</h2>
            <p>
              Share your vessel details, current location and the areas requiring attention with Nereus Subsea. Our
              team will discuss the service scope and operational requirements with you.
            </p>
            <a className="btn" href="/contact-us" data-enquire="" data-service={enquiry}>
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
