// METHODS: the four approaches as cards that cascade in when the section is expanded
export default function Methods() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--methods" aria-labelledby="methodsTitle">
      <div className="wrap">
        <div className="svc-narrow">
          <h2 id="methodsTitle" data-split="">
            Underwater Hull Cleaning Methods
          </h2>
          <div className="rm" data-readmore="">
            <p className="rm__lead">
              Different vessels and fouling conditions require different cleaning techniques. Nereus Subsea assesses the
              vessel's condition before recommending an appropriate method. The selected approach considers effective
              cleaning, hull-coating care and operational requirements.
            </p>
            <div className="rm__more" id="rmMethods" inert>
              <div className="rm__body">
                <p>
                  The selection of an underwater hull cleaning method depends on vessel type, the extent and nature of
                  marine growth, hull coating condition, access and operational requirements. The following are common
                  approaches used in underwater cleaning; the method used for a particular job depends on the equipment
                  and scope available.
                </p>
                <div className="svc-methods">
                  <article className="svc-method">
                    <h4>Manual Hull Cleaning</h4>
                    <p>
                      Manual cleaning uses suitable brushes, cloths or scraping tools to remove deposits from selected
                      underwater areas. It can be useful where controlled, localised cleaning is required or where
                      access and surface characteristics make powered equipment unsuitable.
                    </p>
                  </article>
                  <article className="svc-method">
                    <h4>Powered Rotary Brush Cleaning</h4>
                    <p>
                      Powered rotary brush systems use mechanical brushes to remove biofouling from appropriate hull
                      surfaces. Brush type, pressure and operating technique should be selected according to the coating
                      system, surface profile and fouling condition.
                    </p>
                  </article>
                  <article className="svc-method">
                    <h4>Non-Powered Brush Cleaning</h4>
                    <p>
                      Non-powered brushing uses manually operated tools to remove light deposits and early-stage marine
                      growth from suitable areas. It allows the operator to apply controlled effort and is selected
                      based on surface condition and accessibility.
                    </p>
                  </article>
                  <article className="svc-method">
                    <h4>Other Specialist Cleaning Techniques</h4>
                    <p>
                      Depending on the application and equipment available, specialist techniques such as controlled
                      water jetting or other purpose-designed systems may be considered. These techniques require
                      careful assessment to ensure they are suitable for the vessel's coating, fouling condition and
                      local environmental requirements.
                    </p>
                  </article>
                </div>
                <p>
                  Nereus Subsea considers the underwater condition, vessel requirements and relevant operational
                  constraints before recommending a cleaning approach. The objective is to remove targeted marine growth
                  effectively while taking care to protect the vessel's underwater coating and surrounding marine
                  environment.
                </p>
              </div>
            </div>
            <div className="rm__actions">
              <button className="rm__toggle" type="button" aria-expanded="false" aria-controls="rmMethods">
                <span className="rm__label">Read more</span>
                <span className="rm__icon" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
