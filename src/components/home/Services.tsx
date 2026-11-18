import { serviceAnchor, UNDERWATER_SERVICES } from "@/content/services";

// SERVICES: pinned slide sequence on desktop (motion.js), stacked list otherwise. Each slide has an id (the menu's
// service links scroll to it) and buttons to the service's pages (content/services.ts); on hover a button fills
// with rising water (styles.css .svc__list).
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
        {UNDERWATER_SERVICES.map((service, i) => {
          const { title, text, image, path, crumb, links = [{ label: crumb, href: path }] } = service;
          return (
            <article key={title} className="svc" id={serviceAnchor(service)}>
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
                <ul className="svc__list">
                  {links.map(({ label, href }) => (
                    <li key={href}>
                      <a href={href}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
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
