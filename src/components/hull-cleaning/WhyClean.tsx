// WHY: copy beside a photo that arrives with the tide (data-tide) and drifts with scroll
export default function WhyClean() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--why" aria-labelledby="whyTitle">
      <div className="wrap svc-split">
        <div className="svc-split__text">
          <h2 id="whyTitle" data-split="">
            Why Underwater Hull Cleaning Is Important?
          </h2>
          <div className="rm" data-readmore="">
            <p className="rm__lead">
              Marine growth and biofouling can affect vessel speed, fuel efficiency and overall performance. Regular
              underwater hull cleaning helps manage drag and maintain hull condition. It also supports planned vessel
              maintenance and more efficient operations.
            </p>
            <div className="rm__more" id="rmWhy" inert>
              <div className="rm__body">
                <p>
                  When a vessel remains in seawater, marine organisms can attach to its submerged surfaces. The type and
                  extent of growth depend on factors such as water temperature, vessel activity, trading pattern,
                  anchorage duration and the condition of the antifouling coating.
                </p>
                <p>
                  Biofouling can increase surface roughness and resistance as the vessel moves through water. This may
                  contribute to higher propulsion demand, increased fuel consumption and reduced operating efficiency.
                  Growth on propellers and other underwater components can also affect their performance.
                </p>
                <p>
                  Underwater hull cleaning removes suitable marine deposits while the vessel remains afloat, where
                  permitted and operationally feasible. The cleaning method should be selected carefully to suit the
                  fouling level and coating type, helping manage biofouling while reducing the risk of unnecessary
                  coating damage.
                </p>
                <p>
                  For vessels calling at or operating around Singapore, cleaning plans should take account of applicable
                  port requirements, environmental controls and any required approvals. Nereus Subsea can assess the
                  requested scope and discuss the appropriate service arrangements.
                </p>
              </div>
            </div>
            <div className="rm__actions">
              <button className="rm__toggle" type="button" aria-expanded="false" aria-controls="rmWhy">
                <span className="rm__label">Read more</span>
                <span className="rm__icon" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <figure className="svc-figure" data-tide="">
          <img
            src="/assets/shared/photos/fouling-900.webp"
            srcSet="/assets/shared/photos/fouling-900.webp 900w, /assets/shared/photos/fouling-1600.webp 1600w"
            sizes="(max-width: 900px) 100vw, 50vw"
            alt="Diver in a dive helmet inspecting a structure covered in marine growth"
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
