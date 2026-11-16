// ADVANTAGES: always visible; each row of cards slides in one by one, alternate rows from opposite sides
export default function Advantages() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--adv" aria-labelledby="advTitle">
      <div className="wrap">
        <div className="svc-narrow">
          <h3 id="advTitle" className="svc-h" data-split="">
            Advantages of Underwater Hull Cleaning
          </h3>
          <p className="rm__lead svc-adv__lead">
            Professional underwater hull cleaning helps manage marine growth and biofouling. It supports the maintenance
            of vessel hulls and selected underwater components. Appropriate cleaning can also help reduce the
            operational impact of excessive fouling.
          </p>
          <ul className="svc-adv">
            <li className="svc-adv__item">
              <span className="svc-adv__num" aria-hidden="true">
                01
              </span>
              <p>
                <strong>Biofouling Management:</strong>Removes targeted marine growth and deposits that can increase
                hull roughness and resistance.
              </p>
            </li>
            <li className="svc-adv__item">
              <span className="svc-adv__num" aria-hidden="true">
                02
              </span>
              <p>
                <strong>Support for Vessel Efficiency:</strong>Reducing suitable fouling can help manage hydrodynamic
                drag and support efficient vessel operation. Actual fuel and performance outcomes depend on vessel
                condition and operating profile.
              </p>
            </li>
            <li className="svc-adv__item">
              <span className="svc-adv__num" aria-hidden="true">
                03
              </span>
              <p>
                <strong>Maintenance During Port Calls:</strong>Where permitted and operationally feasible, in-water
                cleaning may be arranged while a vessel remains afloat.
              </p>
            </li>
            <li className="svc-adv__item">
              <span className="svc-adv__num" aria-hidden="true">
                04
              </span>
              <p>
                <strong>Underwater Component Cleaning:</strong>Cleaning of agreed areas such as propellers, rudders and
                other accessible components can form part of a vessel's underwater maintenance plan.
              </p>
            </li>
            <li className="svc-adv__item">
              <span className="svc-adv__num" aria-hidden="true">
                05
              </span>
              <p>
                <strong>Coating-Conscious Cleaning:</strong>Selecting suitable equipment and techniques for the coating
                and fouling condition helps reduce the risk of avoidable coating damage.
              </p>
            </li>
            <li className="svc-adv__item">
              <span className="svc-adv__num" aria-hidden="true">
                06
              </span>
              <p>
                <strong>Maintenance Planning:</strong>Cleaning observations and available underwater images or reports
                can help operators plan follow-up inspection and maintenance, where included in the agreed scope.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
