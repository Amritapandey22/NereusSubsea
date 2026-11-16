// HERO: no video — deep-water gradient with light rays; same waterline plunge into the next section (motion.js). All
// copy on this page is verbatim from nereussubsea.com/our-purpose.
export default function PurposeHero() {
  return (
    <section className="hero hero--page" id="top" aria-labelledby="pgTitle">
      <div className="hero__media pg-hero__bg" aria-hidden="true">
        <div className="hero__frame">
          <div className="pg-hero__rays" />
        </div>
      </div>
      <div className="hero__floor" aria-hidden="true" />
      <div className="hero__plunge" aria-hidden="true">
        <svg className="hero__surface" viewBox="0 0 2880 90" preserveAspectRatio="none">
          <path
            className="hero__surface-back"
            d="M0 50 C240 20 480 20 720 50 S1200 80 1440 50 S1920 20 2160 50 S2640 80 2880 50"
          />
          <path
            className="hero__surface-front"
            d="M0 60 C360 36 360 36 720 60 S1080 84 1440 60 S1800 36 2160 60 S2520 84 2880 60 V90 H0Z"
          />
        </svg>
        <div className="hero__water">
          <div className="hero__bubbles">
            <i style={{ "--x": "8%", "--s": "5px", "--d": "0s", "--t": "7s" }} />
            <i style={{ "--x": "19%", "--s": "9px", "--d": "2.4s", "--t": "9s" }} />
            <i style={{ "--x": "33%", "--s": "4px", "--d": "4.1s", "--t": "6s" }} />
            <i style={{ "--x": "47%", "--s": "7px", "--d": "1.1s", "--t": "8s" }} />
            <i style={{ "--x": "58%", "--s": "11px", "--d": "3.3s", "--t": "10s" }} />
            <i style={{ "--x": "71%", "--s": "5px", "--d": "0.4s", "--t": "7s" }} />
            <i style={{ "--x": "84%", "--s": "8px", "--d": "2.9s", "--t": "9s" }} />
            <i style={{ "--x": "93%", "--s": "4px", "--d": "5.2s", "--t": "6s" }} />
          </div>
        </div>
      </div>
      <div className="pg-hero__inner">
        <nav className="pg-crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Our purpose &amp; core values</span>
        </nav>
        <h1 id="pgTitle" className="pg-hero__title" data-chars="">
          Our Purpose &amp; Core Values
        </h1>
        <p className="pg-hero__quote">“ Your Performance is our Business ”</p>
      </div>
    </section>
  );
}
