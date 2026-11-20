// ENVIRONMENT: copy beside a seabed photo
export default function Environment() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--env" aria-labelledby="envTitle">
      <div className="wrap svc-split">
        <div className="svc-split__text">
          <h3 id="envTitle" className="svc-h" data-split="">
            Environmental Considerations of Underwater Hull Cleaning
          </h3>
          <div className="rm" data-readmore="">
            <p className="rm__lead">
              Underwater hull cleaning should be planned with care for the surrounding marine environment. Local port
              rules may determine which cleaning methods and debris-control arrangements are permitted. Vessel operators
              should confirm applicable requirements before work is scheduled.
            </p>
            <div className="rm__more" id="rmEnv" inert>
              <div className="rm__body">
                <p>
                  Marine growth removed during in-water cleaning may include organisms and material that should not be
                  released indiscriminately into the surrounding water. Environmental requirements and permitted
                  cleaning methods can vary by port, location, coating type and the nature of the fouling.
                </p>
                <p>
                  Before arranging underwater hull cleaning in Singapore, vessel operators should confirm the applicable
                  requirements with the relevant port or authority and establish whether the proposed method,
                  debris-management arrangements and work location are permitted. Where required, suitable containment,
                  capture or other environmental controls should be planned.
                </p>
                <p>
                  The cleaning method should also be appropriate for the vessel's antifouling system and the condition
                  of its hull. A coating-conscious approach helps avoid unnecessary coating damage and supports
                  responsible underwater maintenance.
                </p>
              </div>
            </div>
            <div className="rm__actions">
              <button className="rm__toggle" type="button" aria-expanded="false" aria-controls="rmEnv">
                <span className="rm__label">Read more</span>
                <span className="rm__icon" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <figure className="svc-figure" data-tide="">
          <img
            src="/assets/underwater-hull-cleaning/seabed-900.webp"
            srcSet="/assets/underwater-hull-cleaning/seabed-900.webp 900w, /assets/underwater-hull-cleaning/seabed-1600.webp 1600w"
            sizes="(max-width: 900px) 100vw, 50vw"
            alt="Divers surveying a pipeline on the seabed"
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
