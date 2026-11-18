import InnerHero from "@/components/inner/InnerHero";

// UNDERWATER SERVICES ACROSS UAE PORTS: hero with the intro, the ports on a tilted map like the homepage's (choose a
// port to see its heading; "Read more" shows its text), then the reasons and the closing call to action. Wording is
// the client's. Map coordinates mark each port's location (Sharjah: Hamriyah Port; Dubai Ports: Dubai Harbour, between
// Jebel Ali and Port Rashid) and only place the pins.
const PORTS = [
  {
    name: "Fujairah",
    lat: 25.17,
    lon: 56.36,
    title: "Fujairah Port: Expert Underwater Maintenance and Hull Cleaning",
    text: "At Fujairah Port, Nereus Subsea offers comprehensive underwater services, including hull cleaning, propeller polishing, underwater welding, and detailed inspections. Our experienced divers operate with precision, ensuring your vessel's integrity and performance are maintained efficiently. Utilizing high-definition underwater CCTV systems and eco-friendly cleaning technologies, we provide reliable solutions that meet international standards, minimizing downtime and enhancing operational efficiency.",
  },
  {
    name: "Jebel Ali",
    lat: 25.01,
    lon: 55.06,
    title: "Jebel Ali Port: Comprehensive Underwater Repairs and Inspections",
    text: "In Jebel Ali Port, Nereus Subsea delivers a full range of underwater services such as hull cleaning, propeller maintenance, underwater welding, and thorough inspections. Our team ensures rapid response times and adherence to safety protocols, keeping your vessel in optimal condition. With state-of-the-art equipment and certified divers, we address all underwater maintenance needs, supporting seamless port operations.",
  },
  {
    name: "Sharjah",
    lat: 25.47,
    lon: 55.5,
    title: "Sharjah Port: Reliable Underwater Surveys and Maintenance",
    text: "Nereus Subsea provides dependable underwater services in Sharjah Port, including hull cleaning, propeller polishing, underwater repairs, and comprehensive inspections. Our skilled divers utilize advanced techniques to ensure your vessel meets performance and safety standards. We focus on delivering efficient solutions that minimize operational disruptions, maintaining your vessel's readiness and compliance.",
  },
  {
    name: "Port Khalid",
    lat: 25.36,
    lon: 55.37,
    title: "Port Khalid: Specialized Underwater Inspections and Hull Cleaning",
    text: "At Port Khalid, Nereus Subsea offers specialized underwater services such as detailed inspections, hull cleaning, propeller maintenance, and underwater repairs. Our team employs high-definition CCTV systems to conduct thorough assessments, ensuring accurate diagnostics and effective maintenance. We prioritize safety and efficiency, providing services that enhance your vessel's performance and longevity.",
  },
  {
    name: "Port Rashid",
    lat: 25.27,
    lon: 55.28,
    title: "Port Rashid: Advanced Underwater Maintenance and Repairs",
    text: "Nereus Subsea delivers advanced underwater services in Port Rashid, including hull cleaning, propeller polishing, underwater welding, and comprehensive inspections. Our certified divers operate under strict safety protocols, utilizing cutting-edge equipment to perform precise maintenance tasks. We ensure your vessel remains compliant and operational, reducing downtime and enhancing efficiency.",
  },
  {
    name: "Ras Al Khaimah",
    lat: 25.9,
    lon: 56.02,
    title: "Ras Al Khaimah Port: Efficient Underwater Services and Hull Cleaning",
    text: "In Ras Al Khaimah Port, Nereus Subsea provides efficient underwater services such as hull cleaning, propeller maintenance, underwater repairs, and detailed inspections. Our experienced divers use eco-friendly cleaning methods and advanced tools to maintain your vessel's condition. We focus on delivering timely and effective solutions that support uninterrupted port operations.",
  },
  {
    name: "Khor Fakkan",
    lat: 25.35,
    lon: 56.36,
    title: "Khor Fakkan Port: Comprehensive Underwater Inspections and Maintenance",
    text: "Nereus Subsea offers comprehensive underwater services in Khor Fakkan Port, including hull cleaning, propeller polishing, underwater welding, and thorough inspections. Our team ensures rapid response and adherence to safety standards, maintaining your vessel's performance and compliance. Utilizing state-of-the-art equipment, we provide reliable maintenance solutions tailored to your vessel's needs.",
  },
  {
    name: "Dubai Ports",
    lat: 25.1,
    lon: 55.15,
    title: "Dubai Ports: Integrated Underwater Services Across All Locations",
    text: "Across all Dubai ports, including Jebel Ali and Port Rashid, Nereus Subsea delivers integrated underwater services such as hull cleaning, propeller maintenance, underwater repairs, and detailed inspections. Our certified divers operate with precision, ensuring your vessel's integrity and performance are upheld. We provide timely and efficient solutions that support seamless port operations and compliance.",
  },
];

const REASONS = [
  "Certified and Experienced Divers",
  "24/7 Availability and Rapid Response",
  "Advanced Equipment and Eco-Friendly Techniques",
  "Comprehensive Underwater Maintenance and Repairs",
  "High-Definition CCTV Inspections and Reporting",
  "Compliance with International Safety Standards",
];

export function UaePortsHero() {
  return (
    <InnerHero
      title="Comprehensive Underwater Services Across UAE Ports"
    >
      <div className="svc-hero__copy">
        <p className="rm__lead">
          Nereus Subsea provides expert underwater services across all major UAE ports, ensuring vessels maintain
          optimal performance and compliance without the need for dry docking. Our certified commercial divers
          specialize in underwater repairs, maintenance, inspections, surveys, and hull cleaning, utilizing advanced
          equipment and eco-friendly techniques. We proudly serve the following ports: <strong>Fujairah</strong>,{" "}
          <strong>Jebel Ali</strong>, <strong>Sharjah</strong>, <strong>Port Khalid</strong>, <strong>Port Rashid</strong>,{" "}
          <strong>Ras Al Khaimah</strong>, <strong>Khor Fakkan</strong>, and <strong>Dubai</strong>.
        </p>
      </div>
    </InnerHero>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

const Arrow = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
);

// The ports on a tilted map of the UAE, built from the homepage map's blocks (styles.css .ports); uae-map.js draws
// the coast and pins and switches the port shown. The list and every port's text are rendered here.
export function PortMap() {
  return (
    <section data-dive="" className="ports ports--uae" id="uaePorts" aria-labelledby="portMapTitle">
      <div className="ports__inner">
        <div className="ports__panel">
          <h2 id="portMapTitle" className="ports__title" data-split="">
            Underwater Services by Port
          </h2>
          <h3 className="ports__label">Our UAE Port Coverage</h3>
          <div className="ports__list" aria-label="Choose a port">
            <ol className="ports__track">
              {PORTS.map(({ name, lat, lon }, i) => (
                <li key={name}>
                  <button
                    className={`ports__item${i === 0 ? " is-active" : ""}`}
                    type="button"
                    aria-pressed={i === 0}
                    tabIndex={i === 0 ? 0 : -1}
                    data-lat={lat}
                    data-lon={lon}
                    data-flag="ae"
                    data-country="United Arab Emirates"
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="ports__controls">
            <button className="ports__arrow" type="button" aria-label="Previous port" data-step="-1">
              <Arrow d="M5 15l7-7 7 7" />
            </button>
            <button className="ports__arrow" type="button" aria-label="Next port" data-step="1">
              <Arrow d="M5 9l7 7 7-7" />
            </button>
            <span className="ports__count">
              <b data-port-index="">01</b> / {pad(PORTS.length)}
            </span>
          </div>
          <div className="port-detail" aria-live="polite">
            {PORTS.map(({ name, title, text }, i) => (
              <article key={name} className="uae-port" hidden={i !== 0}>
                <h3 className="uae-port__title">{title}</h3>
                <div className="rm" data-readmore="">
                  <div className="rm__more" id={`rmPort${i}`} inert>
                    <div className="rm__body">
                      <p>{text}</p>
                    </div>
                  </div>
                  <div className="rm__actions">
                    <button className="rm__toggle" type="button" aria-expanded="false" aria-controls={`rmPort${i}`}>
                      <span className="rm__label">Read more</span>
                      <span className="rm__icon" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="ports__stage">
          <div className="ports__map" aria-hidden="true">
            <div className="ports__plane">
              <svg className="ports__svg" preserveAspectRatio="none">
                <path className="ports__land" />
                <path className="ports__land ports__land--home" />
                <g className="ports__countries" />
              </svg>
              <div className="ports__ground" />
            </div>
            <div className="ports__pins" />
          </div>
          <div className="ports__mapnav">
            <button className="ports__mapbtn" type="button" aria-label="Previous port on map" data-step="-1">
              <Arrow d="M15 5l-7 7 7 7" />
            </button>
            <span className="ports__mapname">{PORTS[0].name}</span>
            <button className="ports__mapbtn" type="button" aria-label="Next port on map" data-step="1">
              <Arrow d="M9 5l7 7-7 7" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUae() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--methods" aria-labelledby="whyUaeTitle">
      <div className="wrap">
        <div className="svc-narrow svc-narrow--center">
          <h2 id="whyUaeTitle" data-split="">
            Why Choose Nereus Subsea for Underwater Services in the UAE?
          </h2>
        </div>
        <ul className="tick-list" data-stagger="">
          {REASONS.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
        <div className="svc-narrow svc-narrow--center inner-close">
          <p className="svc-intro">
            Ensure your vessel's optimal performance and compliance with Nereus Subsea's professional underwater
            services across the UAE. Contact us today to schedule your service at any of the major UAE ports.
          </p>
          <a className="btn" href="/contact-us" data-enquire="">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
