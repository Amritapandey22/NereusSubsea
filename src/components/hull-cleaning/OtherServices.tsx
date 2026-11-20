// OTHER SERVICES: five cards (3 + 2, the second row centred); photos arrive with the tide. UWILD links to the
// Underwater Survey page (surveys cover UWILD); Salvage has no page, so it points to the homepage's services section.
export default function OtherServices() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--others" aria-labelledby="othersTitle">
      <div className="wrap">
        <div className="svc-narrow svc-narrow--center">
          <h5 id="othersTitle" className="svc-h5" data-split="">
            Other Underwater Services
          </h5>
          <p className="svc-intro">
            Explore other underwater services provided by Nereus Subsea. Our service portfolio supports vessel
            inspection, maintenance and underwater operations. Select a service card to learn more about its scope and
            applications.
          </p>
        </div>
        <ul className="svc-cards">
          <li>
            <a className="svc-card" href="/underwater-inspection">
              <figure data-tide="">
                <img
                  src="/assets/shared/photos/hull-inspection.jpg"
                  alt=""
                  width="1280"
                  height="720"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <strong className="svc-card__title">Underwater Inspection</strong>
              <p>Underwater assessment of vessel hulls and selected submerged structures.</p>
              <i aria-hidden="true">→</i>
            </a>
          </li>
          <li>
            <a className="svc-card" href="/underwater-ship-repair">
              <figure data-tide="">
                <img
                  src="/assets/shared/services/repair.webp"
                  alt=""
                  width="720"
                  height="1080"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <strong className="svc-card__title">Underwater Repairs</strong>
              <p>Underwater repair solutions for vessel hulls and other submerged components.</p>
              <i aria-hidden="true">→</i>
            </a>
          </li>
          <li>
            <a className="svc-card" href="/underwater-survey">
              <figure data-tide="">
                <img
                  src="/assets/underwater-hull-cleaning/inspection.webp"
                  alt=""
                  width="960"
                  height="539"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <strong className="svc-card__title">UWILD Inspection</strong>
              <p>Underwater inspection services in support of vessel survey and maintenance requirements.</p>
              <i aria-hidden="true">→</i>
            </a>
          </li>
          <li>
            <a className="svc-card" href="/rov-hull-inspection-services">
              <figure data-tide="">
                <img src="/assets/shared/services/rov.jpg" alt="" width="496" height="744" loading="lazy" decoding="async" />
              </figure>
              <strong className="svc-card__title">Underwater ROV Services</strong>
              <p>Remote visual inspection using remotely operated vehicle technology, where suitable.</p>
              <i aria-hidden="true">→</i>
            </a>
          </li>
          <li>
            <a className="svc-card" href="/#services">
              <figure data-tide="">
                <img
                  src="/assets/underwater-hull-cleaning/salvage.webp"
                  alt=""
                  width="960"
                  height="636"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <strong className="svc-card__title">Salvage and Recovery Services</strong>
              <p>Underwater support for agreed salvage and recovery requirements.</p>
              <i aria-hidden="true">→</i>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
