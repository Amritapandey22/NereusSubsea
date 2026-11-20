// ABOUT / SKIP THE BROKER: scroll story over underwater footage. The intro, then the four reasons to deal directly,
// one at a time as the footage changes (scripts/pages/home.js); the company line sits along the bottom throughout.
const REASONS = [
  {
    title: "Direct Communication",
    text: "Connect directly with the team responsible for your underwater service requirements.",
  },
  {
    title: "Operational Responsibility",
    text: "Direct involvement in planning, coordinating, and executing our services.",
  },
  {
    title: "Technical Expertise",
    text: "Practical knowledge of commercial diving and underwater marine operations.",
  },
  {
    title: "Clear Accountability",
    text: "A direct line to the team responsible for the operation, from planning to reporting.",
  },
];

// The company line, phrase by phrase. Each reason lights the phrase it belongs to (REASON_PHRASE in home.js).
const MOTTO = ["Direct Service.", "Direct Expertise.", "Clear Accountability."];

export default function About() {
  return (
    <section className="dive" id="about" aria-labelledby="diveTitle">
      <div className="dive__stage">
        <div className="dive__window">
          <div className="dive__ambient is-active" data-img="/assets/home/skip-the-broker/hull-cleaning-machine.jpg" aria-hidden="true" />
          <div className="dive__ambient" data-img="/assets/shared/footer/nereus-diver-brush.jpg" aria-hidden="true" />
          <div className="dive__ambient" data-img="/assets/home/skip-the-broker/hull-cleaning-machine-green.jpg" aria-hidden="true" />
          <div className="dive__rays" aria-hidden="true" />
          <div className="dive__frame">
            <video
              className="dive__video is-active"
              data-step-video="0"
              muted
              loop
              playsInline
              preload="none"
              data-poster="/assets/home/skip-the-broker/hull-cleaning-machine.jpg"
              data-src="/assets/home/skip-the-broker/hull-cleaning-machine.mp4"
              aria-hidden="true"
            />
            <video
              className="dive__video"
              data-step-video="2"
              muted
              loop
              playsInline
              preload="none"
              data-poster="/assets/home/skip-the-broker/hull-cleaning-machine-green.jpg"
              data-src="/assets/home/skip-the-broker/hull-cleaning-machine-green.mp4"
              aria-hidden="true"
            />
          </div>
          <div className="dive__frame dive__frame--portrait">
            <video
              className="dive__video"
              data-step-video="1"
              muted
              loop
              playsInline
              preload="none"
              data-poster="/assets/shared/footer/nereus-diver-brush.jpg"
              data-src="/assets/shared/footer/nereus-diver-brush.mp4"
              aria-hidden="true"
            />
          </div>
          <div className="dive__shade" aria-hidden="true" />
          <div className="dive__caustics" aria-hidden="true" />
          <div className="dive__bubbles" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="dive__surface" aria-hidden="true" />
        <div className="dive__seam" aria-hidden="true" />
        <div className="dive__intro">
          <h2 id="diveTitle">Physical Underwater Service Provider</h2>
          <p className="dive__tagline">Skip the Broker. Deal with the Doers.</p>
          <p className="dive__lead">
            Nereus Subsea is a physical underwater service provider, not simply an intermediary connecting clients with
            third-party contractors. We directly coordinate and deliver the underwater services we undertake through our
            operational teams, technical expertise, and specialised capabilities. For vessel owners and ship managers,
            this means direct communication, better coordination, and clear accountability throughout the service
            delivery process.
          </p>
          <ul className="dive__facts" aria-label="Company at a glance">
            <li>
              <b>2016</b>
              <span>Founded in the UAE</span>
            </li>
            <li>
              <b>3</b>
              <span>Offices · UAE, Singapore, Greece</span>
            </li>
            <li>
              <b>24/7</b>
              <span>Diver teams on call</span>
            </li>
          </ul>
        </div>
        <div className="dive__steps">
          <h3 className="dive__why">Why Deal Directly With Nereus Subsea?</h3>
          {REASONS.map(({ title, text }, i) => (
            <article key={title} className="step" data-step={i}>
              <p className="step__num">
                {String(i + 1).padStart(2, "0")} / {String(REASONS.length).padStart(2, "0")}
              </p>
              <h4>{title}</h4>
              <p>{text}</p>
              {i === REASONS.length - 1 && (
                <a className="btn" href="#contact" data-enquire="">
                  Discuss your vessel
                </a>
              )}
            </article>
          ))}
        </div>
        {/* The company line stays on screen through the whole section; each phrase lights up with the reasons it
            belongs to, and the line above fills as you scroll (scripts/pages/home.js). */}
        <div className="dive__motto">
          <i className="dive__motto-bar" aria-hidden="true" />
          <p className="dive__motto-line">
            {MOTTO.map((phrase) => (
              <span key={phrase} className="dive__motto-phrase">
                {phrase}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
