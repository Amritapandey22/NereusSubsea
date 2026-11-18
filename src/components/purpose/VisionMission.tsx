// YOUR PERFORMANCE IS OUR BUSINESS (Vision & Mission): each card leads with a glossy 3D icon on a frosted-glass tile
// that tilts in depth on hover (purpose.css). Vision: a glass globe whose meridians turn and a satellite circling
// on an orbit ring (SVG animation). Mission: a raised target with a dart that flies into the bullseye as the card
// scrolls in (purpose.js).

function Globe() {
  // Meridians of a turning wireframe globe: each one's width follows |sin| of its longitude, a quarter turn apart.
  const meridians = [0, 2, 4, 6];
  return (
    <svg className="pg-glyph pg-glyph--vision" viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <radialGradient id="vmGlobe" cx="36%" cy="30%" r="78%">
          <stop offset="0" stopColor="#d9f7ff" />
          <stop offset="0.22" stopColor="#5fdcff" />
          <stop offset="0.6" stopColor="#1b78b4" />
          <stop offset="1" stopColor="#0a3458" />
        </radialGradient>
        <radialGradient id="vmShine" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vmRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#4fd8ff" stopOpacity="0.6" />
        </linearGradient>
        <radialGradient id="vmShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#00101e" stopOpacity="0.55" />
          <stop offset="1" stopColor="#00101e" stopOpacity="0" />
        </radialGradient>
        <clipPath id="vmClip">
          <circle cx="80" cy="78" r="46" />
        </clipPath>
      </defs>

      <ellipse cx="80" cy="144" rx="44" ry="7" fill="url(#vmShadow)" />

      {/* Orbit: the far half behind the globe, the near half (and the satellite) in front. */}
      <g transform="rotate(-16 80 78)">
        <ellipse cx="80" cy="78" rx="68" ry="20" fill="none" stroke="#4fd8ff" strokeOpacity="0.3" strokeWidth="1.6" />
      </g>

      <circle cx="80" cy="78" r="46" fill="url(#vmGlobe)" />
      <g clipPath="url(#vmClip)" fill="none" stroke="#fff" strokeOpacity="0.42" strokeWidth="1.2">
        <ellipse cx="80" cy="78" rx="46" ry="9" />
        <ellipse cx="80" cy="56" rx="40" ry="7" />
        <ellipse cx="80" cy="100" rx="40" ry="7" />
        {meridians.map((offset) => (
          <ellipse key={offset} cx="80" cy="78" rx="46" ry="46">
            <animate
              attributeName="rx"
              values="0;32.5;46;32.5;0"
              keyTimes="0;0.25;0.5;0.75;1"
              dur="8s"
              begin={`-${offset}s`}
              repeatCount="indefinite"
            />
          </ellipse>
        ))}
      </g>
      <ellipse cx="62" cy="56" rx="19" ry="11" fill="url(#vmShine)" transform="rotate(-32 62 56)" />
      <circle cx="80" cy="78" r="46" fill="none" stroke="url(#vmRim)" strokeWidth="1.8" />

      <g transform="rotate(-16 80 78)">
        <path id="vmOrbitNear" d="M12 78 A68 20 0 0 0 148 78" fill="none" stroke="#4fd8ff" strokeOpacity="0.85" strokeWidth="2" />
        <circle r="4.5" fill="#e8fbff" className="pg-glyph__sat">
          <animateMotion dur="5s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
            <mpath href="#vmOrbitNear" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur="5s" repeatCount="indefinite" />
        </circle>
      </g>
    </svg>
  );
}

function Target() {
  return (
    <svg className="pg-glyph pg-glyph--mission" viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <radialGradient id="vmDeep" cx="38%" cy="32%" r="80%">
          <stop offset="0" stopColor="#5fdcff" />
          <stop offset="0.55" stopColor="#1a6fa8" />
          <stop offset="1" stopColor="#0a3458" />
        </radialGradient>
        <radialGradient id="vmPale" cx="38%" cy="32%" r="80%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#bfeeff" />
          <stop offset="1" stopColor="#6cc6e8" />
        </radialGradient>
        <radialGradient id="vmBull" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#4fd8ff" />
          <stop offset="1" stopColor="#0d5d93" />
        </radialGradient>
        <linearGradient id="vmShaft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#7a9db3" />
        </linearGradient>
        <linearGradient id="vmFin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#bff3ff" />
          <stop offset="1" stopColor="#1b8fd0" />
        </linearGradient>
        <linearGradient id="vmGloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="vmShadow2" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#00101e" stopOpacity="0.55" />
          <stop offset="1" stopColor="#00101e" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="80" cy="146" rx="46" ry="7" fill="url(#vmShadow2)" />
      {/* The board's edge, a little below its face, reads as thickness. */}
      <circle cx="80" cy="86" r="52" fill="#072a47" />
      <g stroke="#fff" strokeOpacity="0.35" strokeWidth="1">
        <circle cx="80" cy="80" r="52" fill="url(#vmDeep)" />
        <circle cx="80" cy="80" r="40" fill="url(#vmPale)" />
        <circle cx="80" cy="80" r="28" fill="url(#vmDeep)" />
        <circle cx="80" cy="80" r="16" fill="url(#vmPale)" />
      </g>
      <circle className="pg-bull" cx="80" cy="80" r="8" fill="url(#vmBull)" />
      {/* Gloss across the top of the board. */}
      <path d="M36 66 A46 46 0 0 1 124 66 A60 36 0 0 0 36 66 Z" fill="url(#vmGloss)" />
      <circle className="pg-ring" cx="80" cy="80" r="8" fill="none" stroke="#4fd8ff" strokeWidth="2.5" />

      <g className="pg-arrow">
        <path d="M82 78 L134 26" stroke="url(#vmShaft)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M80 80 L88 76 L84 72 Z" fill="#e8fbff" />
        <path d="M126 34 L120 20 L132 28 Z" fill="url(#vmFin)" />
        <path d="M126 34 L140 40 L132 28 Z" fill="url(#vmFin)" />
        <path d="M134 26 L130 14 L140 22 Z" fill="url(#vmFin)" />
        <path d="M134 26 L146 30 L140 22 Z" fill="url(#vmFin)" />
      </g>
    </svg>
  );
}

export default function VisionMission() {
  return (
    <section data-dive="" className="pg-vm" aria-labelledby="vmTitle">
      <div className="wrap">
        <h2 id="vmTitle" className="pg-center pg-section-title" data-split="">
          Your Performance is Our Business
        </h2>
        <div className="pg-vm__grid">
          <article className="pg-vm__card">
            <div className="pg-badge">
              <Globe />
            </div>
            <h3>Vision</h3>
            <p data-lines="">
              To be preferred Marine support service provider to the maritime industry, Ports &amp; terminals operators,
              shipyards and to the offshore oil and gas industry.
            </p>
          </article>
          <article className="pg-vm__card">
            <div className="pg-badge">
              <Target />
            </div>
            <h3>Mission</h3>
            <p data-lines="">
              To deliver value to our customers, stakeholders and partners by championing safety, reliability and
              quality in our services.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
