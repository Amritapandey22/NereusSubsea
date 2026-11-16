// VISION & MISSION: redrawn icons (telescope over waves, target + arrow) that draw themselves in; the arrow flies into
// the bullseye and the telescope sweeps the horizon (purpose.js)
export default function VisionMission() {
  return (
    <section data-dive="" className="pg-vm" aria-labelledby="vmTitle">
      <div className="wrap">
        <h2 id="vmTitle" className="pg-center" data-split="">
          Vision &amp; Mission
        </h2>
        <div className="pg-vm__grid">
          <article className="pg-vm__card">
            <svg className="pg-icon pg-icon--vision" viewBox="0 0 200 160" aria-hidden="true">
              <g className="pg-scope">
                <path pathLength="1" d="M54 86 L150 50 a14 14 0 0 1 10 26 L64 112 a14 14 0 0 1 -10 -26 Z" />
                <ellipse cx="155" cy="63" rx="9" ry="15" transform="rotate(-21 155 63)" />
                <path pathLength="1" d="M88 74 L94 92 M118 62 L124 80" />
                <path pathLength="1" d="M36 96 L56 89 L62 106 L42 113 Z" />
              </g>
              <path pathLength="1" d="M92 100 L80 132 M104 96 L116 132" />
              <path
                className="pg-wave"
                pathLength="1"
                d="M24 138 C44 128 64 128 84 138 S124 148 144 138 S164 128 180 136"
              />
              <path className="pg-wave pg-wave--2" pathLength="1" d="M44 150 C60 143 76 143 92 150 S124 157 140 150" />
              <circle className="pg-glint" cx="166" cy="56" r="3" />
            </svg>
            <h3>Vision</h3>
            <p data-lines="">
              To be preferred Marine support service provider to the maritime industry, Ports &amp; terminals operators,
              shipyards and to the offshore oil and gas industry.
            </p>
          </article>
          <article className="pg-vm__card">
            <svg className="pg-icon pg-icon--mission" viewBox="0 0 200 160" aria-hidden="true">
              <circle pathLength="1" cx="112" cy="70" r="52" />
              <circle pathLength="1" cx="112" cy="70" r="36" />
              <circle pathLength="1" cx="112" cy="70" r="20" />
              <circle className="pg-bull" cx="112" cy="70" r="7" />
              <path pathLength="1" d="M90 118 L80 146 M134 118 L144 146 M70 148 H154" />
              <g className="pg-arrow">
                <path d="M40 70 H108" />
                <path d="M40 70 l-10 -9 M40 70 l-10 9 M50 70 l-10 -9 M50 70 l-10 9" />
                <path className="pg-arrow__tip" d="M108 70 l-10 -6 v12 Z" />
              </g>
              <circle className="pg-ring" cx="112" cy="70" r="7" />
            </svg>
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
