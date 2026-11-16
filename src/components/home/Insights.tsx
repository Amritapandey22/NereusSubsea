// INSIGHTS: latest three blog posts; image wipes and title rises (motion.js)
export default function Insights() {
  return (
    <section data-dive="" className="insights" id="insights" aria-labelledby="insightsTitle">
      <div className="wrap">
        <header className="insights__head">
          <div>
            <h2 id="insightsTitle" data-split="">
              From the dive log.
            </h2>
          </div>
          <a className="insights__all" href="https://www.nereussubsea.com/blog/" target="_blank" rel="noopener">
            All articles <span aria-hidden="true">→</span>
          </a>
        </header>
        <div className="insights__grid">
          <article className="post">
            <a
              className="post__link"
              href="https://www.nereussubsea.com/blog/common-thruster-problems-and-how-underwater-inspection-helps/"
              target="_blank"
              rel="noopener"
            >
              <figure className="post__media">
                <img
                  src="/media/blog/thruster.jpg"
                  alt="Diver servicing a ship's thruster propeller"
                  width="400"
                  height="400"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <p className="post__meta">
                <span>Repair &amp; inspection</span>
                <time dateTime="2026-10-29">29 Oct 2026</time>
              </p>
              <h3>Common thruster problems and how underwater inspection helps</h3>
              <p className="post__excerpt">
                Propeller damage, marine growth, debris and wear all cut thruster performance — regular inspection
                catches them early.
              </p>
              <span className="post__cta" aria-hidden="true">
                Read article<i>→</i>
              </span>
            </a>
          </article>
          <article className="post">
            <a
              className="post__link"
              href="https://www.nereussubsea.com/blog/how-underwater-blanking-supports-safer-vessel-maintenance/"
              target="_blank"
              rel="noopener"
            >
              <figure className="post__media">
                <img
                  src="/media/blog/blanking.jpg"
                  alt="Diver fitting a blanking plate to a ship's hull opening"
                  width="400"
                  height="400"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <p className="post__meta">
                <span>Underwater repair</span>
                <time dateTime="2026-10-17">17 Oct 2026</time>
              </p>
              <h3>How underwater blanking supports safer vessel maintenance</h3>
              <p className="post__excerpt">
                Blanking gives crews access to sea chests, valves and outlets for inspection or repair while the vessel
                stays afloat.
              </p>
              <span className="post__cta" aria-hidden="true">
                Read article<i>→</i>
              </span>
            </a>
          </article>
          <article className="post">
            <a
              className="post__link"
              href="https://www.nereussubsea.com/blog/environmental-considerations-of-hull-cleaning/"
              target="_blank"
              rel="noopener"
            >
              <figure className="post__media">
                <img
                  src="/media/blog/hull-cleaning-environment.jpg"
                  alt="Diver surfacing beside a fouled ship hull in port"
                  width="400"
                  height="400"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <p className="post__meta">
                <span>Hull cleaning</span>
                <time dateTime="2026-09-29">29 Sep 2026</time>
              </p>
              <h3>What are the environmental considerations of hull cleaning?</h3>
              <p className="post__excerpt">
                Biofouling builds up on every hull, raising fuel burn — and how it comes off has environmental
                consequences.
              </p>
              <span className="post__cta" aria-hidden="true">
                Read article<i>→</i>
              </span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
