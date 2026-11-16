// SERVICES: pinned slide sequence on desktop (motion.js), stacked list otherwise. Each service links to its own page
// (Underwater Hull Cleaning is built; the others are placeholder pages until their content is supplied).
// Photos: Underwater Maintenance and Underwater Inspection are the client's images; the rest are the current site's
// photos until images are supplied.
type Service = {
  title: string;
  text: string;
  image: { src: string; width: number; height: number; alt: string };
  link?: { href: string; label: string };
};

const SERVICES: Service[] = [
  {
    title: "Underwater Maintenance",
    text: "Keep your vessel performing at its best with professional underwater maintenance solutions. We undertake specialised underwater servicing to support vessel reliability and minimise operational disruptions.",
    image: {
      src: "/media/services/underwater-maintenance.webp",
      width: 1280,
      height: 720,
      alt: "Commercial diver servicing a vessel's underwater equipment",
    },
    link: { href: "/underwater-maintenance", label: "Underwater maintenance" },
  },
  {
    title: "Underwater Repairs",
    text: "Address underwater defects with reliable repair solutions for vessels and marine structures. Our experienced teams undertake specialised underwater repair operations to support asset integrity and operational continuity.",
    image: { src: "/media/services/repair.webp", width: 720, height: 1080, alt: "Welder repairing a ship's propeller" },
    link: { href: "/underwater-ship-repair", label: "Underwater ship repair" },
  },
  {
    title: "Underwater Inspection",
    text: "Gain a clearer understanding of your vessel's underwater condition through professional inspection services. We assess hulls, propellers, and submerged structures to help identify defects and maintenance requirements.",
    image: {
      src: "/media/services/underwater-inspection.webp",
      width: 1280,
      height: 720,
      alt: "Commercial diver inspecting a ship's fouled hull by hand",
    },
    link: { href: "/underwater-inspection", label: "Underwater inspection" },
  },
  {
    title: "Underwater Surveys",
    text: "Make informed maintenance decisions with detailed underwater surveys and condition assessments. Our survey capabilities support UWILD requirements and applicable vessel classification inspections.",
    image: {
      src: "/media/hull-inspection.jpg",
      width: 1280,
      height: 720,
      alt: "Two divers surveying a ship's hull with a camera and lights",
    },
    link: { href: "/underwater-survey", label: "Underwater survey" },
  },
  {
    title: "Underwater Hull Cleaning",
    text: "Restore hull performance with effective underwater cleaning and marine growth removal solutions. Our hull cleaning services help reduce hydrodynamic resistance, improve fuel efficiency, and support environmental sustainability.",
    image: {
      src: "/media/hull-cleaning/fouling-1600.webp",
      width: 1600,
      height: 900,
      alt: "Diver in a dive helmet working on a surface covered in marine growth",
    },
    link: { href: "/underwater-hull-cleaning", label: "Underwater hull cleaning" },
  },
  {
    title: "ROV Services",
    text: "Access challenging underwater environments with remotely operated vehicle inspection solutions. Our ROV capabilities support visual surveys and underwater assessments of vessel hulls and submerged structures",
    image: {
      src: "/media/services/rov.jpg",
      width: 496,
      height: 744,
      alt: "Diver guiding a remotely operated vehicle over the seabed",
    },
  },
];

export default function Services() {
  return (
    <section data-dive="" className="services" id="services" aria-labelledby="servicesTitle">
      <header className="services__head wrap">
        <h2 id="servicesTitle" data-split="">
          Complete Underwater Solutions. One Trusted Partner.
        </h2>
        <p className="services__intro" data-lines="">
          Nereus Subsea delivers specialised commercial diving and underwater marine services to support vessel
          performance, safety, and operational reliability. Our experienced teams provide professional underwater
          maintenance, repairs, inspections, surveys, hull cleaning, and ROV services across Singapore, UAE, and Greece.
        </p>
      </header>
      <div className="services__stage">
        {SERVICES.map(({ title, text, image, link }, i) => (
          <article key={title} className="svc">
            <figure className="svc__media">
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="svc__text">
              <h3 className="svc__eyebrow">
                {String(i + 1).padStart(2, "0")}. {title}
              </h3>
              <p className="svc__lead">{text}</p>
              {link && (
                <ul className="svc__list">
                  <li>
                    <a href={link.href}>{link.label}</a>
                  </li>
                </ul>
              )}
            </div>
          </article>
        ))}
        <div className="services__progress" aria-hidden="true">
          <i>
            <b id="svcBar" />
          </i>{" "}
          <span id="svcIndex">01</span>
        </div>
      </div>
    </section>
  );
}
