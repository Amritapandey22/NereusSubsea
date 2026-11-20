import { PORTS } from "@/scripts/data/ports.js";

// PORTS COVERED & OFFICES: the three offices, then the serif port list, beside a live tilted map (scripts/ports.js
// builds the list and pins). Choosing an office flies the map to it and lists the ports it serves; choosing a port
// shows that port and the route from its office.
const OFFICES = [
  { name: "UAE", region: "Middle East", flag: "ae" },
  { name: "Singapore", region: "Asia", flag: "sg" },
  { name: "Greece", region: "Europe", flag: "gr" },
];

export default function Ports() {
  return (
    <section data-dive="" className="ports" id="ports" aria-labelledby="portsTitle">
      <div className="ports__inner">
        <div className="ports__panel">
          <h2 id="portsTitle" className="ports__title" data-split="">
            Underwater Marine Services Across Key Maritime Locations.
          </h2>
          <h3 className="ports__label">Our Offices</h3>
          <ul className="ports__offices">
            {OFFICES.map(({ name, region, flag }) => (
              <li key={name}>
                <button className="office-pick" type="button" data-office={name} aria-pressed="false">
                  <img src={`/assets/shared/flags/${flag}.webp`} alt="" width="28" height="28" loading="lazy" decoding="async" />
                  <span className="office-pick__text">
                    <b>
                      {name} — {region}
                    </b>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <h3 className="ports__label">Our Port Coverage</h3>
          <div className="ports__list" id="portsList" aria-label="Choose a port" />
          <div className="ports__controls">
            <button className="ports__arrow" id="portPrev" type="button" aria-label="Previous port">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 15l7-7 7 7" />
              </svg>
            </button>
            <button className="ports__arrow" id="portNext" type="button" aria-label="Next port">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 9l7 7 7-7" />
              </svg>
            </button>
            <span className="ports__count">
              <b id="portIndex">02</b> / {PORTS.length}
            </span>
          </div>
          <div className="port-detail" id="portCard" aria-live="polite">
            <p className="port-detail__name">
              <img
                id="portFlag"
                src="/assets/shared/flags/ae.webp"
                alt=""
                width="28"
                height="28"
                loading="lazy"
                decoding="async"
              />
              <span id="portName">UAE</span>
            </p>
            <ul className="port-detail__facts">
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3v18M7 8h10M5 14a7 7 0 0 0 14 0M12 3a2 2 0 1 0 0 .01" />
                </svg>
                <span>
                  <small id="portFactA">Primary port</small>
                  <b id="portPrimary">Fujairah · Jebel Ali</b>
                </span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13 3L5 13h6l-1 8 8-10h-6l1-8z" />
                </svg>
                <span>
                  <small id="portFactB">Mobilisation</small>
                  <b id="portMob">Same day</b>
                </span>
              </li>
            </ul>
            <p className="port-detail__text" id="portText">
              Home port of our UAE office — diver teams and equipment are based here, on call 24/7.
            </p>
            {/* Ports served from the Greece office: worldwide consulting & coordination, with a direct email (ports.js) */}
            <a
              className="btn btn--small port-detail__cta"
              id="portCta"
              href="mailto:enquiry@nereussubsea.com?subject=Global%20underwater%20service%20enquiry"
              hidden
            >
              Let&apos;s discuss your global underwater service needs
            </a>
            <ul className="chips port-detail__services" id="portServices" />
          </div>
        </div>
        <div className="ports__stage">
          <div className="ports__map" aria-hidden="true">
            <div className="ports__plane" id="portsPlane">
              <svg className="ports__svg" preserveAspectRatio="none">
                <path className="ports__land" />
                <path className="ports__route" id="portsRoute" pathLength="1" />
                <path className="ports__route-flow" id="portsRouteFlow" pathLength="100" />
                <circle className="ports__wake" r="2.0" style={{ "--o": "0.45" }}>
                  <animateMotion dur="5s" begin="0.1s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#portsRoute" />
                  </animateMotion>
                </circle>
                <circle className="ports__wake" r="1.6" style={{ "--o": "0.3" }}>
                  <animateMotion dur="5s" begin="0.2s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#portsRoute" />
                  </animateMotion>
                </circle>
                <circle className="ports__wake" r="1.2" style={{ "--o": "0.18" }}>
                  <animateMotion dur="5s" begin="0.3s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#portsRoute" />
                  </animateMotion>
                </circle>
                <circle className="ports__ship" r="2.4">
                  <animateMotion dur="5s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#portsRoute" />
                  </animateMotion>
                </circle>
              </svg>
              <div className="ports__ground" id="portsGround" />
            </div>
            <div className="ports__pins" id="portsPins" />
          </div>
          <div className="ports__mapnav">
            <button className="ports__mapbtn" id="mapPrev" type="button" aria-label="Previous port on map">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <span className="ports__mapname" id="mapPortName">
              UAE
            </span>
            <button className="ports__mapbtn" id="mapNext" type="button" aria-label="Next port on map">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
