// /abc — island tour prototype (kept off the homepage). HERO: island tour film (hero-tour.js). It pauses on each hub
// (UAE, Singapore, Greece) until the visitor taps the island's "Explore" pin: the stage zooms in and a card with the
// hub's details opens; "Next" zooms back out and the film carries on to the next hub. After the closing overview it
// loops.
export default function TourHero() {
  return (
    <section className="hero" id="top" aria-labelledby="heroTitle">
      <h1 className="sr-only" id="heroTitle">
        Nereus Subsea — underwater ship maintenance with diver teams in the UAE, Singapore and Greece
      </h1>
      <div className="hero__media">
        <div className="hero__frame">
          {/* Stage: zooms into the paused island (hero-tour.js); the frame keeps the scroll push-in */}
          <div className="hero__stage" id="heroStage">
            <picture>
              {" "}
              <source type="image/webp" srcSet="/assets/abc/hero-tour-poster.webp" />{" "}
              <img
                className="hero__poster"
                id="heroPoster"
                src="/assets/abc/hero-tour-poster.jpg"
                alt=""
                aria-hidden="true"
                width="1280"
                height="720"
                fetchPriority="high"
                decoding="async"
              />{" "}
            </picture>{" "}
            <video
              className="hero__video"
              id="heroVideo"
              aria-hidden="true"
              muted
              playsInline
              preload="none"
              data-src="/assets/abc/hero-tour.mp4"
            />{" "}
            {/* "Explore" pin for the island the film is paused on; positioned on the island by hero-tour.js */}{" "}
            <button
              className="tour-pin"
              id="tourPin"
              type="button"
              aria-controls="heroCard"
              aria-expanded="false"
              hidden
            >
              <span className="tour-pin__dot" aria-hidden="true" /> <span className="tour-pin__label" />
            </button>
          </div>
        </div>
      </div>
      {/* Hub card: filled from hero-tour.js when an island is opened */}
      <aside className="spot-card" id="heroCard" tabIndex={-1} aria-labelledby="heroCardTitle">
        <button className="spot-card__close" type="button" aria-label="Close and continue the tour">
          ×
        </button>
        <p className="eyebrow spot-card__eyebrow" />
        <h2 className="spot-card__title" id="heroCardTitle" />
        <p className="spot-card__text" />
        <ul className="spot-card__facts" />
        <div className="spot-card__actions">
          <button className="btn spot-card__next" type="button">
            <span className="spot-card__next-label">Next</span>
            <span aria-hidden="true">→</span>
          </button>
          <a className="spot-card__link" href="/#ports">
            Ports map
          </a>
        </div>
      </aside>
      <div className="hero__floor" aria-hidden="true" />
      {/* Plunge: a wave-edged waterline rises over the footage on scroll, ending in the About section's water colour */}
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
    </section>
  );
}
