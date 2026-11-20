// HERO: the hub film (public/assets/home/hero/hero-film.mp4) flies over the three hubs and pauses on each one, UAE, Greece
// then Singapore, until the visitor opens its "Explore" pin: the stage zooms in and the hub's card opens; "Next"
// carries the film on. After the closing overview it fades into a final still. Runs on every page load
// (scripts/hero-tour.js; the stops and card copy are in scripts/pages/home.js).
export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="heroTitle">
      <h1 className="sr-only" id="heroTitle">
        Nereus Subsea — underwater ship maintenance with diver teams in the UAE, Singapore and Greece
      </h1>
      <div className="hero__media">
        <div className="hero__frame">
          {/* Stage: zooms onto the hub being explored (hero-tour.js); the frame keeps the scroll push-in */}
          <div className="hero__stage" id="heroStage">
            <img
              className="hero__poster"
              id="heroPoster"
              src="/assets/home/hero/hero-film-poster.jpg"
              alt=""
              aria-hidden="true"
              width="1280"
              height="720"
              fetchPriority="high"
              decoding="async"
            />
            <video
              className="hero__video"
              id="heroVideo"
              aria-hidden="true"
              muted
              playsInline
              preload="none"
              data-src="/assets/home/hero/hero-film.mp4"
              data-src-hd="/assets/home/hero/hero-film-1440.mp4"
            />
            {/* The pause frame at full resolution, over the film while it waits on a hub (hero-tour.js) */}
            <img className="hero__still" id="heroStill" alt="" aria-hidden="true" decoding="async" />
            {/* Final still: the film fades into it when it ends (hero-tour.js loads it during the last hub) */}
            <img className="hero__end" id="heroEnd" data-src="/assets/home/hero/hero-final.jpg" alt="" aria-hidden="true" decoding="async" />
            {/* Crisp copy of the film's own hub label while it is paused on a hub (hero-tour.js) */}
            <span className="tour-tag" id="tourTag" aria-hidden="true" hidden>
              <svg viewBox="0 0 24 32">
                <path d="M12 0C5.4 0 0 5.3 0 11.9 0 20.6 12 32 12 32s12-11.4 12-20.1C24 5.3 18.6 0 12 0z" />
                <circle cx="12" cy="11.5" r="4.6" />
              </svg>
              <span className="tour-tag__name" />
            </span>
            {/* "Explore" pin for the hub the film is paused on; placed on the island by hero-tour.js */}
            <button className="tour-pin" id="tourPin" type="button" aria-controls="heroCard" aria-expanded="false" hidden>
              <span className="tour-pin__dot" aria-hidden="true" /> <span className="tour-pin__label" />
            </button>
          </div>
        </div>
      </div>
      {/* Hub card: filled from hero-tour.js when a hub is opened */}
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
          <a className="spot-card__link" href="#ports">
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
