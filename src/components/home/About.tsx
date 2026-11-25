// ABOUT / SKIP THE BROKER: scroll story over underwater footage. The intro, then the four reasons to deal directly,
// as a deck of animated cards standing in depth: each scroll step brings the next card forward (scripts/pages/home.js); the
// company line sits along the bottom throughout.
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

// A small moving line drawing for each reason, in the same order (animated in styles.css, .reason__art).
const ART = [
  // Direct Communication: two points joined by a line, a signal running between them.
  <svg key="link" viewBox="0 0 200 120">
    <path className="art-line" d="M38 60 C80 20 120 100 162 60" />
    <path className="art-pulse" d="M38 60 C80 20 120 100 162 60" />
    <circle className="art-ring" cx="38" cy="60" r="16" />
    <circle className="art-ring art-ring--b" cx="162" cy="60" r="16" />
    <circle className="art-dot" cx="38" cy="60" r="7" />
    <circle className="art-dot" cx="162" cy="60" r="7" />
  </svg>,
  // Operational Responsibility: one centre, everything turning around it.
  <svg key="orbit" viewBox="0 0 200 120">
    <ellipse className="art-line" cx="100" cy="60" rx="78" ry="30" />
    <ellipse className="art-line art-line--b" cx="100" cy="60" rx="50" ry="46" />
    <g className="art-orbit">
      <circle className="art-dot" cx="178" cy="60" r="6" />
    </g>
    <g className="art-orbit art-orbit--b">
      <circle className="art-dot" cx="100" cy="14" r="5" />
    </g>
    <circle className="art-core" cx="100" cy="60" r="13" />
  </svg>,
  // Technical Expertise: a sonar sweep.
  <svg key="sonar" viewBox="0 0 200 120">
    <circle className="art-line" cx="100" cy="60" r="18" />
    <circle className="art-line" cx="100" cy="60" r="36" />
    <circle className="art-line" cx="100" cy="60" r="54" />
    <path className="art-line" d="M100 6 V114 M46 60 H154" />
    <path className="art-sweep" d="M100 60 L100 6 A54 54 0 0 1 146.8 33 Z" />
    <circle className="art-blip" cx="128" cy="40" r="4" />
    <circle className="art-blip art-blip--b" cx="76" cy="84" r="3.5" />
  </svg>,
  // Clear Accountability: a shield, its tick drawing in.
  <svg key="shield" viewBox="0 0 200 120">
    <path className="art-line" d="M100 10 L146 26 V60 C146 86 126 104 100 112 C74 104 54 86 54 60 V26 Z" />
    <path className="art-shield" d="M100 22 L134 34 V60 C134 80 119 93 100 100 C81 93 66 80 66 60 V34 Z" />
    <path className="art-tick" d="M82 60 L95 73 L120 46" />
  </svg>,
];

// The company line, phrase by phrase. Each reason lights the phrase it belongs to (REASON_PHRASE in home.js).
const MOTTO = ["Direct Service.", "Direct Expertise.", "Clear Accountability."];

export default function About() {
  return (
    <section className="dive" id="about" aria-labelledby="diveTitle">
      <div className="dive__stage">
        <div className="dive__window">
          {/* Slow drifting glows behind the cards */}
          <div className="dive__aurora" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="dive__rays" aria-hidden="true" />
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
        {/* Left: the question, and the four reasons as a running index (the one on screen is lit). */}
        <div className="dive__steps">
          <h3 className="dive__why">Why Deal Directly With Nereus Subsea?</h3>
          <ol className="dive__index" aria-hidden="true">
            {REASONS.map(({ title }, i) => (
              <li key={title}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {title}
              </li>
            ))}
          </ol>
        </div>
        {/* Right: the reasons as a deck of cards standing in depth. Each scroll step brings the next card to the
            front and deals the last one away; the deck leans with the cursor and the front card carries a light
            that follows it (home.js sets each card's place, --d, and the pointer position). */}
        <div className="dive__deck" id="diveDeck">
          {REASONS.map(({ title, text }, i) => (
            <article key={title} className="reason" data-step={i} style={{ "--i": String(i), "--d": String(i) }}>
              <div className="reason__art" aria-hidden="true">
                {ART[i]}
              </div>
              <span className="reason__ghost" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="reason__num">
                {String(i + 1).padStart(2, "0")} / {String(REASONS.length).padStart(2, "0")}
              </p>
              <h4>{title}</h4>
              <p className="reason__text">{text}</p>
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
