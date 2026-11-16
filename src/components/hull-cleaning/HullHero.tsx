// HERO: no video and no waterline plunge — deep-water gradient with light rays (page.css). Every content block shows
// its first paragraph; "Read more" expands the rest, word by word (service.js). Copy is verbatim from the client brief
// for nereussubsea.com/underwater-hull-cleaning.
export default function HullHero() {
  return (
    <section className="hero hero--page hero--svc" id="top" aria-labelledby="pgTitle">
      <div className="hero__media pg-hero__bg" aria-hidden="true">
        <div className="hero__frame">
          <div className="pg-hero__rays" />
        </div>
      </div>
      <div className="hero__floor" aria-hidden="true" />
      <div className="pg-hero__inner svc-hero__inner">
        <nav className="pg-crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/#services">Services</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Underwater hull cleaning</span>
        </nav>
        <h1 id="pgTitle" className="pg-hero__title svc-hero__title" data-chars="">
          Underwater Hull Cleaning Services in Singapore
        </h1>
        <div className="rm svc-hero__copy" data-readmore="">
          <p className="rm__lead">
            Keep your vessel performing at its best with professional underwater hull cleaning services from Nereus
            Subsea. We help remove marine growth, biofouling and deposits from vessel hulls and selected underwater
            components. Our cleaning solutions are selected according to vessel condition, coating requirements and
            operational needs.
          </p>
          <div className="rm__more" id="rmHero" inert>
            <div className="rm__body">
              <p>
                Vessels operating in marine environments gradually accumulate biofouling on submerged surfaces. Slime,
                algae, barnacles and other marine organisms can increase hull roughness and hydrodynamic resistance,
                affecting vessel speed and potentially increasing fuel consumption.
              </p>
              <p>
                Nereus Subsea provides underwater hull cleaning services in Singapore, with cleaning solutions selected
                according to the vessel type, fouling condition, hull coating and operational requirements. Depending on
                the scope agreed, cleaning may cover hull surfaces, propellers, rudders, sea chests and other accessible
                underwater areas.
              </p>
              <p>
                Our team considers the condition of the underwater surfaces and the vessel's maintenance requirements
                before recommending a suitable approach. Regular inspection and appropriately planned cleaning can help
                vessel operators manage biofouling and maintain underwater assets.
              </p>
            </div>
          </div>
          <div className="rm__actions">
            <a className="btn" href="/#contact" data-enquire="" data-service="Underwater Maintenance">
              Get In Touch With Us
            </a>
            <button className="rm__toggle" type="button" aria-expanded="false" aria-controls="rmHero">
              <span className="rm__label">Read more</span>
              <span className="rm__icon" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
