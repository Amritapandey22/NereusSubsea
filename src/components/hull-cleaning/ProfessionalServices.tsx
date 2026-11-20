// PROFESSIONAL SERVICES: photo first, copy beside it
export default function ProfessionalServices() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--pro" aria-labelledby="proTitle">
      <div className="wrap svc-split svc-split--flip">
        <div className="svc-split__text">
          <h3 id="proTitle" className="svc-h" data-split="">
            Professional Ship Hull Cleaning Services in Singapore
          </h3>
          <div className="rm" data-readmore="">
            <p className="rm__lead">
              Nereus Subsea supports vessel operators seeking underwater hull cleaning services in Singapore. The
              service scope is planned around vessel type, underwater condition and operational schedule. All work is
              subject to access, applicable permissions and operating conditions.
            </p>
            <div className="rm__more" id="rmPro" inert>
              <div className="rm__body">
                <p>
                  Underwater ship hull cleaning can help vessel owners, ship managers and operators manage biofouling
                  without automatically scheduling a dry-docking period. Where permitted and suitable, in-water cleaning
                  may be planned around a vessel's port call, anchorage or alongside schedule.
                </p>
                <p>
                  The scope can be tailored to the vessel and may include agreed hull areas and selected underwater
                  components. Before work is arranged, the vessel's fouling condition, coating information, location,
                  access, weather and sea conditions, and any applicable permissions should be considered.
                </p>
                <p>
                  If you are planning ship hull cleaning in Singapore, contact Nereus Subsea to discuss the vessel
                  details, required cleaning areas and preferred schedule. Our team can help establish the appropriate
                  scope and operational requirements.
                </p>
              </div>
            </div>
            <div className="rm__actions">
              <button className="rm__toggle" type="button" aria-expanded="false" aria-controls="rmPro">
                <span className="rm__label">Read more</span>
                <span className="rm__icon" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <figure className="svc-figure" data-tide="">
          <img
            src="/assets/shared/photos/hull-work-900.webp"
            srcSet="/assets/shared/photos/hull-work-900.webp 900w, /assets/shared/photos/hull-work-1600.webp 1600w"
            sizes="(max-width: 900px) 100vw, 50vw"
            alt="Diver working on a ship's hull underwater"
            width="1600"
            height="900"
            loading="lazy"
            decoding="async"
            data-parallax="6"
          />
        </figure>
      </div>
    </section>
  );
}
