// CORE VALUES: five values rise in; one opens at a time with its icon drawing; a depth gauge tracks the open value;
// while in view and untouched they open in turn (purpose.js)
export default function CoreValues() {
  return (
    <section data-dive="" className="pg-values" id="core-values" aria-labelledby="valuesTitle">
      <div className="wrap">
        <h2 id="valuesTitle" className="pg-center" data-split="">
          Core Values
        </h2>
        <div className="pg-values__body">
          <div className="pg-gauge" aria-hidden="true">
            <i id="pgGaugeFill" />
            <b id="pgGaugeDot" />
          </div>
          <div className="pg-values__list" id="pgValues">
            <details className="pg-value" open>
              <summary>
                <span className="pg-value__icon">
                  <svg viewBox="0 0 48 48">
                    <path pathLength="1" d="M24 4 L40 10 V22 C40 32 33 40 24 44 C15 40 8 32 8 22 V10 Z" />
                    <path pathLength="1" d="M16 24 L22 30 L33 18" />
                  </svg>
                </span>
                <span className="pg-value__num">01</span>
                <span className="pg-value__name">Integrity</span>
                <span className="pg-value__chev" aria-hidden="true" />
              </summary>
              <div className="pg-value__a">
                <div>
                  <p>
                    Every NEREUS employee will act with the highest level of business ethics and integrity, in
                    compliance with local and International rules and regulations.
                  </p>
                </div>
              </div>
            </details>
            <details className="pg-value">
              <summary>
                <span className="pg-value__icon">
                  <svg viewBox="0 0 48 48">
                    <circle pathLength="1" cx="24" cy="24" r="19" />
                    <path pathLength="1" d="M5 24 H43 M24 5 C30 12 30 36 24 43 C18 36 18 12 24 5" />
                  </svg>
                </span>
                <span className="pg-value__num">02</span>
                <span className="pg-value__name">Social Responsibility &amp; Mutual Respect</span>
                <span className="pg-value__chev" aria-hidden="true" />
              </summary>
              <div className="pg-value__a">
                <div>
                  <ul>
                    <li>
                      We embrace social responsibility and value relationships with stakeholders and communities
                      wherever we operate.
                    </li>
                    <li>
                      Our people all around the world work with different attitude and cultures, understanding them is
                      important.
                    </li>
                  </ul>
                </div>
              </div>
            </details>
            <details className="pg-value">
              <summary>
                <span className="pg-value__icon">
                  <svg viewBox="0 0 48 48">
                    <path pathLength="1" d="M8 30 C8 18 15 10 24 10 C33 10 40 18 40 30 Z" />
                    <path pathLength="1" d="M4 30 H44 M24 10 V20 M18 38 C18 34 30 34 30 38" />
                  </svg>
                </span>
                <span className="pg-value__num">03</span>
                <span className="pg-value__name">Health, Safety &amp; Environment</span>
                <span className="pg-value__chev" aria-hidden="true" />
              </summary>
              <div className="pg-value__a">
                <div>
                  <ul>
                    <li>
                      At NEREUS, safety is the way our life. Our commitment to HSE is at the heart of all our business
                      activities.
                    </li>
                    <li>Respect of our environment and future generations.</li>
                    <li>Safety of our employees</li>
                  </ul>
                </div>
              </div>
            </details>
            <details className="pg-value">
              <summary>
                <span className="pg-value__icon">
                  <svg viewBox="0 0 48 48">
                    <circle pathLength="1" cx="24" cy="19" r="13" />
                    <path pathLength="1" d="M17 30 L13 44 L24 38 L35 44 L31 30" />
                    <path pathLength="1" d="M24 12 L26 17 H31 L27 20 L28.5 25 L24 22 L19.5 25 L21 20 L17 17 H22 Z" />
                  </svg>
                </span>
                <span className="pg-value__num">04</span>
                <span className="pg-value__name">Quality &amp; Operational Excellence</span>
                <span className="pg-value__chev" aria-hidden="true" />
              </summary>
              <div className="pg-value__a">
                <div>
                  <ul>
                    <li>
                      We are always determined to meet our delivery and execution targets without compromising on
                      quality and workmanship standards. At NEREUS we strive for excellence and pursue continuous
                      improvement.
                    </li>
                    <li>Building a quality culture and recognising the ultimate cost of poor quality is key.</li>
                  </ul>
                </div>
              </div>
            </details>
            <details className="pg-value">
              <summary>
                <span className="pg-value__icon">
                  <svg viewBox="0 0 48 48">
                    <circle pathLength="1" cx="16" cy="16" r="6" />
                    <circle pathLength="1" cx="32" cy="16" r="6" />
                    <path
                      pathLength="1"
                      d="M5 38 C5 30 10 25 16 25 C22 25 27 30 27 38 M21 38 C21 30 26 25 32 25 C38 25 43 30 43 38"
                    />
                  </svg>
                </span>
                <span className="pg-value__num">05</span>
                <span className="pg-value__name">Teamwork</span>
                <span className="pg-value__chev" aria-hidden="true" />
              </summary>
              <div className="pg-value__a">
                <div>
                  <ul>
                    <li>
                      We value teamwork and are dedicated to delivering, successful results together with our customers,
                    </li>
                    <li>vendors, colleagues and stakeholders.</li>
                    <li>Deliver solutions for our customers</li>
                    <li>Deliver profit to our stakeholders.</li>
                  </ul>
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
