import Bubbles from "@/components/inner/Bubbles";
import InnerHero from "@/components/inner/InnerHero";

// SHIP AGENCY SERVICES: hero with the intro (the second paragraph unfolds under "Read more"), the services as
// numbered tiles that slide in row by row, reasons beside a photo, port coverage as chips, and a closing panel with
// the agency desk's contact details. Wording is the client's, from nereussubsea.com/ship-agency-services.
const SERVICES = [
  "Port Call Management",
  "Customs & Immigration Clearance",
  "Crew Change & Visa Assistance",
  "Bunkering & Provision Supply",
  "Custom clearing agents for Spare parts and goods",
  "Spare Parts Delivery & Ship Supply",
  "Husbandry Services & CTM",
  "Waste Disposal & MARPOL Compliance",
  "Emergency & Breakdown Support",
  "Offshore & Launch Services",
];

const REASONS = [
  "Complete port coverage across UAE and Oman",
  "24/7 operations and rapid response teams",
  "Deep regional knowledge and strong authority connections",
  "Transparent costing and timely reporting",
  "Single point of contact for all your marine logistics",
  "Tailored services for Tankers, Bulk carriers, liners and offshore vessels",
  "Commitment to HSSE, quality, and MARPOL standards",
];

const PORTS = [
  {
    title: "UAE Ports:",
    ports: "Jebel Ali, Port Rashid (Dubai), Khalifa Port (Abu Dhabi), Fujairah, Sharjah, Khorfakkan, Hamriyah, Ras Al Khaimah, Ajman, Umm Al Quwain, Mina Zayed, Das Island, Ruwais",
  },
  {
    title: "Oman Ports:",
    ports: "Port Sultan Qaboos (Muscat), Sohar, Salalah, Duqm, Mina Al Fahal, Qalhat, Sur, Khasab, Shinas",
  },
];

export function ShipAgencyHero() {
  return (
    <InnerHero
      title="Ship Agency Services in UAE & Oman"
      crumbs={[{ label: "Services", href: "/#services" }, { label: "Ship agency services" }]}
    >
      <h2 className="inner-hero__sub">End-to-End Ship Agency Solutions for Vessels in the GCC</h2>
      <div className="rm svc-hero__copy" data-readmore="">
        <p className="rm__lead">
          Nereus Subsea is your trusted partner for comprehensive ship agency services in the UAE and Oman, offering
          end-to-end port operations, logistics, and vessel support. We serve all major and minor ports, ensuring smooth
          turnaround and efficient operations for all types of vessels—from tankers and bulk carriers to offshore and
          cruise ships.
        </p>
        <div className="rm__more" id="rmHero" inert>
          <div className="rm__body">
            <p>
              With a dedicated team and solid relationships with port authorities, customs officials, and marine service
              providers, we ensure that every port call is managed professionally, transparently, and in full compliance
              with regional regulations.
            </p>
          </div>
        </div>
        <div className="rm__actions">
          <a className="btn" href="/contact-us" data-enquire="">
            Get In Touch With Us
          </a>
          <button className="rm__toggle" type="button" aria-expanded="false" aria-controls="rmHero">
            <span className="rm__label">Read more</span>
            <span className="rm__icon" aria-hidden="true" />
          </button>
        </div>
      </div>
    </InnerHero>
  );
}

export function ServicesOffered() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--why svc-sec--clip" aria-labelledby="offeredTitle">
      <div className="wrap">
        <h2 id="offeredTitle" data-split="">
          Services Offered
        </h2>
        <ul className="svc-adv svc-adv--tiles">
          {SERVICES.map((service, i) => (
            <li key={service} className="svc-adv__item">
              <span className="svc-adv__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p>
                <strong>{service}</strong>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WhyChooseAgency() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--methods" aria-labelledby="whyAgencyTitle">
      <div className="wrap svc-split svc-split--top">
        <div className="svc-split__text">
          <h2 id="whyAgencyTitle" data-split="">
            Why Choose Nereus Subsea for Ship Agency Services?
          </h2>
          <ul className="tick-list tick-list--single" data-stagger="">
            {REASONS.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>
        <figure className="svc-figure svc-figure--tall" data-tide="">
          <img
            src="/media/services/agency.webp"
            alt="Vessel alongside at a port terminal"
            width="960"
            height="640"
            loading="lazy"
            decoding="async"
            data-parallax="6"
          />
        </figure>
      </div>
    </section>
  );
}

export function PortCoverage() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--pro" aria-labelledby="coverageTitle">
      <div className="wrap">
        <h2 id="coverageTitle" data-split="">
          Our Port Coverage in UAE &amp; Oman
        </h2>
        <div className="port-groups" data-stagger="">
          {PORTS.map(({ title, ports }) => (
            <article key={title} className="svc-method port-group">
              <h3>{title}</h3>
              <ul className="chips port-group__list">
                {ports.split(", ").map((port) => (
                  <li key={port}>{port}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ShipAgencyCta() {
  return (
    <section data-dive="" className="svc-cta" aria-labelledby="ctaTitle">
      <div className="wrap">
        <div className="svc-cta__panel">
          <Bubbles />
          <h2 id="ctaTitle">Trust Nereus Subsea for Reliable Ship Agency Services</h2>
          <p>
            With a deep understanding of local port dynamics, global compliance standards, and industry best practices,
            Nereus Subsea is the preferred ship agency partner across UAE and Oman. Our commitment to operational
            excellence, transparency, and personalized service ensures you get maximum value and peace of mind—no
            matter the port, vessel type, or situation.
          </p>
          <p>
            Experience the confidence of working with a team that prioritizes your voyage efficiency and vessel
            readiness—choose Nereus Subsea.
          </p>
          <a className="btn" href="/contact-us" data-enquire="">
            Contact Us
          </a>
          <ul className="cta-contacts">
            <li>
              <a href="mailto:agency@nereussubsea.com">agency@nereussubsea.com</a>
            </li>
            <li>
              <a href="tel:+971522453819">+971 52 245 3819</a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
