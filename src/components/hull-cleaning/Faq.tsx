// FAQ: one question open at a time (service.js); FAQPage structured data below mirrors the answers
export default function Faq() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--faq" id="faq" aria-labelledby="faqTitle">
      <div className="wrap">
        <div className="svc-narrow svc-narrow--center">
          <h2 id="faqTitle" data-split="">
            Frequently Asked Questions
          </h2>
          <p className="svc-intro">
            Find answers to common questions about underwater hull cleaning, biofouling removal and vessel maintenance.
            These FAQs cover cleaning methods, scheduling, equipment and operational considerations. Select a question
            to view its answer.
          </p>
        </div>
        <div className="faq" id="faqList">
          <details className="faq__item">
            <summary>
              <h4>
                <span className="faq__num">1.</span>What is underwater hull cleaning?
              </h4>
              <span className="faq__chev" aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <div>
                <p>
                  Underwater hull cleaning is the removal of marine growth and deposits from a vessel's submerged hull
                  and, where included in the scope, underwater components such as propellers and rudders. It is carried
                  out while the vessel remains afloat, where permitted and operationally suitable.
                </p>
              </div>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <h4>
                <span className="faq__num">2.</span>Why do vessels require regular hull cleaning?
              </h4>
              <span className="faq__chev" aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <div>
                <p>
                  Marine growth can increase hull roughness and resistance, which may affect vessel speed and propulsion
                  demand. Regular assessment and appropriately scheduled cleaning help manage biofouling and support
                  vessel maintenance.
                </p>
              </div>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <h4>
                <span className="faq__num">3.</span>How often should underwater hull cleaning be scheduled?
              </h4>
              <span className="faq__chev" aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <div>
                <p>
                  There is no single schedule that suits every vessel. Frequency depends on trading routes, water
                  conditions, time spent at anchorage, vessel activity, antifouling coating and observed fouling levels.
                  A vessel-specific inspection and maintenance plan is recommended.
                </p>
              </div>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <h4>
                <span className="faq__num">4.</span>Does underwater hull cleaning affect the vessel's antifouling paint?
              </h4>
              <span className="faq__chev" aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <div>
                <p>
                  Cleaning can affect coatings if unsuitable tools, brush types or operating pressure are used. The
                  method should be selected according to the coating manufacturer's guidance, coating condition and
                  fouling level to minimise the risk of damage.
                </p>
              </div>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <h4>
                <span className="faq__num">5.</span>What parts of the vessel can be cleaned underwater?
              </h4>
              <span className="faq__chev" aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <div>
                <p>
                  Depending on access and the agreed scope, cleaning may cover flat bottom and vertical hull areas,
                  propellers, rudders, sea chests and gratings, thruster tunnels and bulbous bow areas.
                </p>
              </div>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <h4>
                <span className="faq__num">6.</span>How does hull cleaning help fuel efficiency?
              </h4>
              <span className="faq__chev" aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <div>
                <p>
                  Biofouling can increase hull roughness and hydrodynamic drag. Removing suitable fouling can reduce
                  this additional resistance and support more efficient operation. The actual effect on fuel consumption
                  depends on vessel design, speed, operating conditions and the extent of fouling.
                </p>
              </div>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <h4>
                <span className="faq__num">7.</span>Is underwater hull cleaning permitted in Singapore?
              </h4>
              <span className="faq__chev" aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <div>
                <p>
                  Underwater hull cleaning is subject to applicable local requirements and permissions. The permitted
                  method and conditions may depend on the location, fouling type, coating, debris-management
                  arrangements and relevant authority requirements. Confirm approvals before work begins.
                </p>
              </div>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <h4>
                <span className="faq__num">8.</span>Can hull cleaning be carried out at anchorage or alongside?
              </h4>
              <span className="faq__chev" aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <div>
                <p>
                  It may be possible, depending on the location, port permissions, vessel schedule, access, weather and
                  sea conditions. The proposed work location and method should be checked against applicable
                  requirements before confirming the operation.
                </p>
              </div>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <h4>
                <span className="faq__num">9.</span>How long does underwater hull cleaning take?
              </h4>
              <span className="faq__chev" aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <div>
                <p>
                  Duration depends on vessel size, the areas to be cleaned, fouling severity, access, visibility, sea
                  conditions, equipment and any operational restrictions. A more reliable estimate can be provided after
                  the scope and vessel details are reviewed.
                </p>
              </div>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <h4>
                <span className="faq__num">10.</span>Is propeller polishing included in hull cleaning?
              </h4>
              <span className="faq__chev" aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <div>
                <p>
                  Propeller polishing is a distinct service and should be confirmed as part of the agreed scope. Vessel
                  operators can ask Nereus Subsea whether propeller cleaning or polishing can be arranged alongside the
                  requested hull-cleaning work.
                </p>
              </div>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <h4>
                <span className="faq__num">11.</span>What equipment is used for underwater hull cleaning?
              </h4>
              <span className="faq__chev" aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <div>
                <p>
                  Equipment may include diver-operated brushes, manual cleaning tools and other specialist systems
                  suitable for the task. The equipment used should be selected according to the hull coating, fouling
                  condition, work scope and local requirements.
                </p>
              </div>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <h4>
                <span className="faq__num">12.</span>Can an inspection report be provided after cleaning?
              </h4>
              <span className="faq__chev" aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <div>
                <p>
                  Reporting arrangements should be agreed when the service is booked. Where included in the scope, a
                  report may contain underwater photographs or video and observations about cleaned areas, visible
                  coating condition and items requiring further attention.
                </p>
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
