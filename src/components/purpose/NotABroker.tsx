// NOT A BROKER: statement lights up word by word; the four reasons rise in along a line that fills with scroll
export default function NotABroker() {
  return (
    <section data-dive="" className="pg-direct" aria-labelledby="directTitle">
      <div className="wrap pg-direct__grid">
        <div className="pg-direct__intro">
          <h2 id="directTitle" data-split="">
            We Are a Physical Service Provider — Not a Broker
          </h2>
          <p className="pg-direct__lead" data-lit="">
            Nereus Subsea is a professional underwater service provider serving the maritime industry across Singapore,
            the UAE and international markets. Our role goes beyond connecting clients with third-party contractors. We
            directly coordinate and deliver the underwater services we undertake through our operational teams,
            technical expertise and specialised capabilities. For vessel owners, ship managers and operators, this means
            dealing directly with the organisation responsible for the service, from understanding the requirement and
            planning the operation to execution, documentation and reporting.
          </p>
        </div>
        <div className="pg-why">
          <h3 className="pg-why__title">Why Does Direct Service Matter?</h3>
          <ol className="pg-why__list" id="pgWhy">
            <li className="pg-reason">
              <span className="pg-reason__num">01</span>
              <div>
                <h4>Direct Communication</h4>
                <p>
                  Your requirement reaches the service provider directly, helping reduce unnecessary communication
                  layers.
                </p>
              </div>
            </li>
            <li className="pg-reason">
              <span className="pg-reason__num">02</span>
              <div>
                <h4>Operational Responsibility</h4>
                <p>Nereus Subsea remains directly involved in coordinating and delivering the services we undertake.</p>
              </div>
            </li>
            <li className="pg-reason">
              <span className="pg-reason__num">03</span>
              <div>
                <h4>Technical Understanding</h4>
                <p>Our teams work with the technical and operational requirements of underwater marine services.</p>
              </div>
            </li>
            <li className="pg-reason">
              <span className="pg-reason__num">04</span>
              <div>
                <h4>Clearer Coordination</h4>
                <p>
                  From initial requirement to completion, clients have a direct line to the team responsible for the
                  operation.
                </p>
              </div>
            </li>
          </ol>
          <p className="pg-why__pledge">Direct service. Direct expertise. Clear accountability.</p>
        </div>
      </div>
    </section>
  );
}
