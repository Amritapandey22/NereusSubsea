import Bubbles from "./Bubbles";
import InnerHero from "./InnerHero";

// A service page whose content has not been supplied yet: the hero with the service name, then a short note and a
// way to get in touch. Replace with the page's own sections (see app/underwater-hull-cleaning) once the copy arrives.
type Props = {
  title: string;
  /** Breadcrumb label for this page. */
  crumb: string;
  /** Preselects this service in the enquiry form (one of ENQUIRY_SERVICES in lib/enquiry.ts). */
  service: string;
};

export default function ServicePlaceholder({ title, crumb, service }: Props) {
  return (
    <>
      <InnerHero title={title} crumbs={[{ label: "Services", href: "/#services" }, { label: crumb }]} short />
      <section data-dive="" className="svc-cta svc-cta--placeholder" aria-labelledby="ctaTitle">
        <div className="wrap">
          <div className="svc-cta__panel">
            <Bubbles />
            <h2 id="ctaTitle">Content to be added</h2>
            <p>
              Details of our {title.toLowerCase()} are on their way. In the meantime, our team can discuss your
              requirement directly.
            </p>
            <a className="btn" href="/contact-us" data-enquire="" data-service={service}>
              Get In Touch With Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
